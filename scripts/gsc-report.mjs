// Weekly Search Console report as Markdown on stdout. Writes no files.
// How to run it and how to set up API access: docs/sops/search-console-report.md
//
// File mode: node scripts/gsc-report.mjs <earlier.csv> <later.csv> [--earlier-period 2026-11-08..2026-12-05] [--later-period ...]
// API mode:  node scripts/gsc-report.mjs --api
//   GSC_KEY_FILE  service account JSON key, outside any git checkout (required)
//   GSC_SITE      Search Console property (default sc-domain:flowstate.net.nz)

import { createSign } from "node:crypto";
import { existsSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseCsv } from "./score-after-run.mjs";

const SOP = "docs/sops/search-console-report.md";
const DEFAULT_SITE = "sc-domain:flowstate.net.nz";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_URL = "https://oauth2.googleapis.com/token";
const INSPECT_URL = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
const LIMIT = 15; // rows per list
const MIN_DROP = 3; // smaller impression drops are noise at this volume
const DAY = 86_400_000;

// Includes the "flo state" misspelling and the founder's name, which the sweeps count as brand.
export const isBrand = (q) => /flow?[\s-]?state|ivan barnett/i.test(q);

// Reads a repo export (query|page,clicks,impressions,...,position|avg_position)
// or Search Console's own CSV ("Top queries" / "Top pages").
export function parseExport(text, name = "export") {
  const records = parseCsv(text.replace(/^﻿/, ""))
    .map((r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k.toLowerCase(), v])));
  if (!records.length) throw new Error(`${name}: no data rows.`);
  const head = Object.keys(records[0]);
  const find = (...names) => names.find((n) => head.includes(n));
  const key = find("query", "top queries", "page", "top pages");
  const position = find("position", "avg_position");
  if (!key || !position || !find("clicks") || !find("impressions")) {
    throw new Error(`${name}: need a query or page column plus clicks, impressions and position (found: ${head.join(", ")}).`);
  }
  const num = (v, row) => {
    const n = Number(v.replace(/,/g, ""));
    if (v === "" || !Number.isFinite(n)) throw new Error(`${name}: "${v}" is not a number (row "${row}").`);
    return n;
  };
  return {
    dimension: key.includes("page") ? "page" : "query",
    rows: records.map((r) => ({ key: r[key], clicks: num(r.clicks, r[key]), impressions: num(r.impressions, r[key]), position: num(r[position], r[key]) })),
  };
}

// "2026-11-08..2026-12-05" -> { start, end, days }
export function parsePeriod(s) {
  const m = /^(\d{4}-\d\d-\d\d)\.\.(\d{4}-\d\d-\d\d)$/.exec(s ?? "");
  const days = m ? (Date.parse(m[2]) - Date.parse(m[1])) / DAY + 1 : NaN;
  if (!(days >= 1)) throw new Error(`Period "${s}" must look like 2026-11-08..2026-12-05 (start..end).`);
  return { start: m[1], end: m[2], days };
}

export function periodWarnings(a, b) {
  if (!a || !b) return ["Period length unknown for at least one export, so changes may only reflect different date ranges. Pass --earlier-period and --later-period."];
  const out = [];
  if (a.days !== b.days) out.push(`The periods differ in length (${a.days} and ${b.days} days), so counts are not comparable.`);
  const overlap = (Math.min(Date.parse(a.end), Date.parse(b.end)) - Math.max(Date.parse(a.start), Date.parse(b.start))) / DAY + 1;
  if (overlap > 0) out.push(`The periods share ${overlap} days, so most of the data is the same in both.`);
  return out;
}

export function compare(earlier, later) {
  const before = new Map(earlier.map((r) => [r.key, r]));
  const after = new Map(later.map((r) => [r.key, r]));
  const byImpressions = (a, b) => b.impressions - a.impressions || a.position - b.position;
  return {
    wins: later.filter((r) => r.position >= 5 && r.position <= 20 && r.impressions > 0).sort(byImpressions),
    losing: later.filter((r) => before.has(r.key)).map((r) => ({ key: r.key, was: before.get(r.key), now: r }))
      .filter(({ was, now }) => now.clicks < was.clicks || was.impressions - now.impressions >= MIN_DROP)
      .sort((a, b) => (b.was.clicks - b.now.clicks) - (a.was.clicks - a.now.clicks) || (b.was.impressions - b.now.impressions) - (a.was.impressions - a.now.impressions)),
    added: later.filter((r) => !before.has(r.key)).sort(byImpressions),
    vanished: earlier.filter((r) => !after.has(r.key)).sort(byImpressions),
  };
}

const cell = (s) => String(s).replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ");
function table(head, rows) {
  if (!rows.length) return ["None."];
  const out = [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.slice(0, LIMIT).map((r) => `| ${r.map(cell).join(" | ")} |`)];
  if (rows.length > LIMIT) out.push("", `Showing ${LIMIT} of ${rows.length}.`);
  return out;
}

export function section(dimension, earlier, later) {
  const { wins, losing, added, vanished } = compare(earlier, later);
  const noun = dimension === "page" ? "Pages" : "Queries";
  const out = [];
  if (dimension === "query") {
    const sum = (rows) => `${rows.length} / ${rows.reduce((n, r) => n + r.clicks, 0)} / ${rows.reduce((n, r) => n + r.impressions, 0)}`;
    out.push("## Brand and non-brand", "", "Queries / clicks / impressions. Brand means a Flow State spelling or Ivan Barnett.", "",
      ...table(["group", "earlier", "later"], [["brand", true], ["non-brand", false]].map(([label, b]) =>
        [label, sum(earlier.filter((r) => isBrand(r.key) === b)), sum(later.filter((r) => isBrand(r.key) === b))])), "");
  }
  const label = (k) => (dimension === "query" && isBrand(k) ? `${k} (brand)` : k);
  const plain = (rows) => table([dimension, "clicks", "impressions", "position"], rows.map((r) => [label(r.key), r.clicks, r.impressions, r.position.toFixed(1)]));
  out.push(`## ${noun} at position 5 to 20 (closest wins)`, "", ...plain(wins), "",
    `## ${noun} losing clicks, or ${MIN_DROP} or more impressions`, "",
    ...table([dimension, "clicks", "impressions", "position"], losing.map(({ key, was, now }) =>
      [label(key), `${was.clicks} to ${now.clicks}`, `${was.impressions} to ${now.impressions}`, `${was.position.toFixed(1)} to ${now.position.toFixed(1)}`])), "",
    `## New ${noun.toLowerCase()} (${added.length})`, "", ...plain(added), "",
    `## Vanished ${noun.toLowerCase()} (${vanished.length}), with their earlier numbers`, "", ...plain(vanished), "");
  return out;
}

export function fileReport(earlier, later, { earlierName = "earlier", laterName = "later", earlierPeriod, laterPeriod } = {}) {
  if (earlier.dimension !== later.dimension) throw new Error("Compare two query exports or two page exports, not one of each.");
  const warnings = periodWarnings(earlierPeriod, laterPeriod);
  for (const [name, { rows }] of [[earlierName, earlier], [laterName, later]]) {
    // Rows with a click are often kept when a file is trimmed, so look at the rows without one.
    const floor = Math.min(...rows.filter((r) => !r.clicks).map((r) => r.impressions));
    if (floor > 1 && floor < Infinity) warnings.push(`${name} has no row without clicks under ${floor} impressions. It looks trimmed, so query totals, "new" and "vanished" are unreliable.`);
  }
  const range = (p) => (p ? ` (${p.start} to ${p.end}, ${p.days} days)` : " (period not given)");
  return ["# Search Console report", "", `Earlier: ${earlierName}${range(earlierPeriod)}`, `Later: ${laterName}${range(laterPeriod)}`, "",
    ...warnings.map((w) => `> Warning: ${w}`), ...(warnings.length ? [""] : []),
    ...section(later.dimension, earlier.rows, later.rows)].join("\n");
}

// Two 28-day windows, the later one ending 3 days ago so the data has settled.
export function apiPeriods(now = new Date()) {
  const day = (back) => new Date(now.getTime() - back * DAY).toISOString().slice(0, 10);
  return { earlier: parsePeriod(`${day(58)}..${day(31)}`), later: parsePeriod(`${day(30)}..${day(3)}`) };
}

export function loadKey(path) {
  if (!path) throw new Error(`API mode needs a Google service account key: set GSC_KEY_FILE to the path of its JSON file, kept outside this repo (see ${SOP}).`);
  if (!existsSync(path)) throw new Error(`GSC_KEY_FILE points to a file that does not exist: ${path}`);
  for (let dir = dirname(realpathSync(resolve(path))); ; dir = dirname(dir)) {
    if (existsSync(join(dir, ".git"))) throw new Error("GSC_KEY_FILE is inside a git checkout; this repo is public, so move the key outside it.");
    if (dirname(dir) === dir) break;
  }
  let key;
  try { key = JSON.parse(readFileSync(path, "utf8")); } catch { key = null; } // parse errors would echo key text
  if (!key?.client_email || !key?.private_key) throw new Error("GSC_KEY_FILE is not a service account JSON key (client_email and private_key are required).");
  return key;
}

export function signJwt({ client_email, private_key }, nowSeconds) {
  const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
  const body = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({ iss: client_email, scope: SCOPE, aud: TOKEN_URL, iat: nowSeconds, exp: nowSeconds + 3600 })}`;
  return `${body}.${createSign("RSA-SHA256").update(body).sign(private_key, "base64url")}`;
}

async function request(fetchFn, url, options) {
  const res = await fetchFn(url, { ...options, signal: AbortSignal.timeout(30_000) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`Google returned HTTP ${res.status} for ${new URL(url).pathname}: ${data.error?.message ?? data.error_description ?? data.error ?? "no detail"}`);
  return data;
}

export async function apiReport({ key, site = DEFAULT_SITE, fetchFn = fetch, now = new Date() }) {
  const { access_token } = await request(fetchFn, TOKEN_URL, {
    method: "POST",
    body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: signJwt(key, Math.floor(now.getTime() / 1000)) }),
  });
  const post = (url, body) => request(fetchFn, url, {
    method: "POST",
    headers: { authorization: `Bearer ${access_token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const searchUrl = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  const search = async (dimension, { start, end }) =>
    ((await post(searchUrl, { startDate: start, endDate: end, dimensions: [dimension], rowLimit: 25000 })).rows ?? [])
      .map((r) => ({ key: r.keys[0], clicks: r.clicks, impressions: r.impressions, position: r.position }));

  const { earlier, later } = apiPeriods(now);
  const out = ["# Search Console report", "", `Property: ${site}`, `Earlier: ${earlier.start} to ${earlier.end}`, `Later: ${later.start} to ${later.end}`, "",
    "Google leaves rare queries out of query data, so query totals are lower than the property's totals.", ""];
  for (const dimension of ["query", "page"]) {
    const [a, b] = await Promise.all([search(dimension, earlier), search(dimension, later)]);
    out.push(...section(dimension, a, b));
  }

  const origin = site.startsWith("sc-domain:") ? `https://${site.slice(10)}/` : site;
  const sitemapUrl = new URL("sitemap.xml", origin).href;
  const res = await fetchFn(sitemapUrl, { signal: AbortSignal.timeout(30_000) });
  if (!res.ok) throw new Error(`Cannot load ${sitemapUrl}: HTTP ${res.status}.`);
  const urls = [...(await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
  if (!urls.length) throw new Error(`${sitemapUrl} lists no URLs.`);

  const missing = [], failed = [];
  let next = 0;
  const worker = async () => {
    while (next < urls.length) {
      const url = urls[next++];
      try {
        const status = (await post(INSPECT_URL, { inspectionUrl: url, siteUrl: site })).inspectionResult?.indexStatusResult;
        if (status?.verdict !== "PASS") missing.push([url, status?.coverageState ?? "no status returned", status?.lastCrawlTime?.slice(0, 10) ?? "never"]);
      } catch (e) {
        failed.push([url, e.message]);
      }
    }
  };
  await Promise.all(Array.from({ length: 5 }, worker));
  out.push(`## Sitemap URLs not indexed (${missing.length} of ${urls.length})`, "",
    ...(missing.length ? ["| URL | Google's status | last crawl |", "|---|---|---|", ...missing.sort().map((r) => `| ${r.map(cell).join(" | ")} |`)] : ["None."]), "");
  if (failed.length) out.push(`## Could not check (${failed.length})`, "", ...failed.sort().map(([url, why]) => `- ${url}: ${why}`), "");
  return out.join("\n");
}

export async function main(argv, env = process.env) {
  if (argv.length === 1 && argv[0] === "--api") {
    return apiReport({ key: loadKey(env.GSC_KEY_FILE), site: env.GSC_SITE || DEFAULT_SITE });
  }
  const files = [], periods = {};
  for (let i = 0; i < argv.length; i++) {
    const flag = /^--(earlier|later)-period$/.exec(argv[i]);
    if (flag) periods[`${flag[1]}Period`] = parsePeriod(argv[++i]);
    else if (argv[i].startsWith("--")) throw new Error(`Unknown option ${argv[i]}.`);
    else files.push(argv[i]);
  }
  if (files.length !== 2) throw new Error("Usage: node scripts/gsc-report.mjs <earlier.csv> <later.csv> [--earlier-period start..end] [--later-period start..end], or --api");
  const [earlier, later] = files.map((f) => parseExport(readFileSync(f, "utf8"), f));
  return fileReport(earlier, later, { earlierName: files[0], laterName: files[1], ...periods });
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).then(
    (report) => console.log(report),
    (e) => { console.error(e.message); process.exitCode = 1; },
  );
}
