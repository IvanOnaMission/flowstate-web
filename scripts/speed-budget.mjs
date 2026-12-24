// Mobile Lighthouse check against a speed budget (docs/sweeps/2026-12-24-speed-check.md).
//
// Usage (repo root, after npm ci; needs Chrome):
//   node scripts/speed-budget.mjs https://flowstate.net.nz [/path ...] [--runs=3]
// Default is one run per page, about a minute: a smoke test. A reliable reading of the
// timings needs --runs=3 or more, with nothing else busy on the machine.
// Exit codes: 0 within budget (there may be warnings), 1 over budget, 2 could not measure.

import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";

export const PATHS = ["/", "/ai-for-electricians/", "/questions/", "/simpro-automation/"];
// Lighthouse's own "slower than expected" line for the host CPU.
export const SLOW_BENCHMARK = 1000;
// timing: true = noisy lab timing, see isHard().
export const BUDGETS = {
  lcp: { label: "LCP ms", max: 3500, timing: true, audit: "largest-contentful-paint" },
  cls: { label: "CLS", max: 0.02, timing: false, audit: "cumulative-layout-shift" },
  tbt: { label: "TBT ms", max: 600, timing: true, audit: "total-blocking-time" },
  kib: { label: "KiB", max: 1000, timing: false, audit: "total-byte-weight", scale: 1 / 1024 },
};

export function parseArgs(argv) {
  let runs = 1;
  const rest = [];
  for (const a of argv) {
    const m = a.match(/^--runs=(\d+)$/);
    if (m && +m[1] > 0) runs = +m[1];
    else if (a.startsWith("-")) throw new Error(`Unknown option ${a} (only --runs=N, N of 1 or more)`);
    else rest.push(a);
  }
  const [base, ...paths] = rest;
  if (!/^https?:\/\//.test(base ?? "")) throw new Error("Give a base URL, for example https://flowstate.net.nz");
  // Git Bash rewrites a leading-slash argument into a Windows path.
  const bad = paths.find((p) => !p.startsWith("/"));
  if (bad) throw new Error(`Paths start with "/", got ${bad} (in Git Bash, set MSYS_NO_PATHCONV=1)`);
  return { base, paths: paths.length ? paths : PATHS, runs };
}

/** Metrics from a Lighthouse JSON report; throws if the report is not a real measurement. */
export function readReport(lhr) {
  if (lhr.runtimeError?.code && lhr.runtimeError.code !== "NO_ERROR")
    throw new Error(`${lhr.runtimeError.code}: ${lhr.runtimeError.message}`);
  const out = { benchmark: lhr.environment?.benchmarkIndex };
  for (const [key, { audit, scale = 1 }] of Object.entries(BUDGETS)) {
    const v = lhr.audits?.[audit]?.numericValue;
    if (!Number.isFinite(v)) throw new Error(`No value for ${audit} in the report`);
    out[key] = v * scale;
  }
  return out;
}

export function median(values) {
  const s = [...values].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/** Medians, plus `noisy`: the metrics whose highest sample is over twice the lowest. */
export function summarise(samples) {
  const out = { noisy: [] };
  for (const key of Object.keys(samples[0])) {
    const values = samples.map((s) => s[key]);
    out[key] = median(values);
    if (Math.max(...values) > 2 * Math.min(...values)) out.noisy.push(key);
  }
  return out;
}

/** Timings only fail the check with 3 or more steady runs on a fast enough, non-CI machine. */
export function isHard(key, { runs, ci, benchmark, noisy = [] }) {
  return !BUDGETS[key].timing || (runs >= 3 && !ci && benchmark >= SLOW_BENCHMARK && !noisy.includes(key));
}

export function judge(result, ctx) {
  const fails = [], warns = [];
  for (const [key, { label, max }] of Object.entries(BUDGETS)) {
    if (result[key] > max)
      (isHard(key, { ...ctx, benchmark: result.benchmark, noisy: result.noisy }) ? fails : warns).push(`${label} ${fmt(key, result[key])} > ${max}`);
  }
  return { fails, warns };
}

const fmt = (key, v) => (key === "cls" ? v.toFixed(3) : String(Math.round(v)));

function measure(url) {
  const pkg = createRequire(import.meta.url).resolve("lighthouse/package.json");
  const dir = mkdtempSync(join(tmpdir(), "speed-"));
  const file = join(dir, "report.json");
  try {
    const run = spawnSync(process.execPath, [
      join(dirname(pkg), "cli", "index.js"), url,
      "--only-categories=performance", "--output=json", `--output-path=${file}`,
      "--chrome-flags=--headless=new", "--quiet", "--disable-full-page-screenshot",
    ], { encoding: "utf8", timeout: 240_000, maxBuffer: 32 * 1024 * 1024 });
    const why = (run.error?.message ?? run.stderr ?? "").trim().slice(-600);
    let report;
    try {
      report = JSON.parse(readFileSync(file, "utf8"));
    } catch {
      throw new Error(`Lighthouse wrote no report (exit ${run.status}). ${why}`);
    }
    // On Windows, Chrome's temp folder can fail to delete (EPERM) after a good report.
    if (run.status !== 0 && !/EPERM/.test(run.stderr ?? ""))
      throw new Error(`Lighthouse exited ${run.status}. ${why}`);
    return readReport(report);
  } finally {
    try { rmSync(dir, { recursive: true, force: true }); } catch { /* left for the OS to clear */ }
  }
}

function main(argv) {
  const { base, paths, runs } = parseArgs(argv);
  const ctx = { runs, ci: Boolean(process.env.CI) };
  const samples = paths.map(() => []);
  // One at a time, in rounds, so a busy spell on the machine is shared between pages.
  for (let i = 0; i < runs; i++)
    paths.forEach((path, p) => {
      const url = new URL(path, base).href;
      try { samples[p].push(measure(url)); } catch (e) { throw new Error(`${url}: ${e.message}`); }
    });

  const results = samples.map(summarise);
  console.log(`Mobile Lighthouse, ${base}, median of ${runs} run(s)`);
  console.table(Object.fromEntries(paths.map((path, p) => [path, Object.fromEntries(
    [...Object.entries(BUDGETS).map(([k, b]) => [b.label, +fmt(k, results[p][k])]),
      ["benchmarkIndex", Math.round(results[p].benchmark)]])])));
  console.log(`Budget: ${Object.values(BUDGETS).map((b) => `${b.label} <= ${b.max}`).join(", ")}`);

  if (runs < 3) console.log("Fewer than 3 runs: timings are indicative only and cannot fail the check.");
  if (results.some((r) => r.noisy.some((k) => BUDGETS[k]?.timing)))
    console.log("Runs disagreed by more than 2x on a timing: that timing is a warning only for that page.");
  if (ctx.ci) console.log("CI: timings are warnings only.");
  if (results.some((r) => !(r.benchmark >= SLOW_BENCHMARK)))
    console.log(`Slow or busy machine (benchmarkIndex under ${SLOW_BENCHMARK}): timings on those pages are warnings only.`);
  let failed = false;
  paths.forEach((path, p) => {
    const { fails, warns } = judge(results[p], ctx);
    for (const w of warns) console.log(`WARN ${path}: ${w}`);
    for (const f of fails) console.log(`FAIL ${path}: ${f}`);
    failed ||= fails.length > 0;
  });
  if (!failed) console.log("No hard budget exceeded.");
  return failed ? 1 : 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    console.error(`Could not measure: ${e.message}`);
    process.exitCode = 2;
  }
}
