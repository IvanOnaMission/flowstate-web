import test from "node:test";
import assert from "node:assert/strict";
import { BUDGETS, PATHS, judge, median, parseArgs, readReport, summarise } from "./speed-budget.mjs";

const report = (values = {}) => ({
  environment: { benchmarkIndex: 1500 },
  audits: Object.fromEntries(Object.entries(BUDGETS).map(([k, b]) =>
    [b.audit, { numericValue: values[k] ?? 0 }])),
});
const over = { lcp: 9000, cls: 0.5, tbt: 2000, kib: 5000, benchmark: 1500 };

test("parseArgs: defaults, paths, runs and errors", () => {
  assert.deepEqual(parseArgs(["https://x.test"]), { base: "https://x.test", paths: PATHS, runs: 1 });
  assert.deepEqual(parseArgs(["http://localhost:3000", "/a/", "--runs=3"]),
    { base: "http://localhost:3000", paths: ["/a/"], runs: 3 });
  assert.throws(() => parseArgs([]), /base URL/);
  assert.throws(() => parseArgs(["https://x.test", "--runs=0"]), /Unknown option/);
  assert.throws(() => parseArgs(["https://x.test", "C:/Program Files/Git/a/"]), /Paths start/);
});

test("readReport converts bytes to KiB and rejects a failed run", () => {
  assert.equal(readReport(report({ kib: 2048 })).kib, 2);
  assert.equal(readReport(report()).benchmark, 1500);
  assert.throws(() => readReport({ runtimeError: { code: "NO_FCP", message: "no paint" } }), /NO_FCP/);
  assert.throws(() => readReport({ audits: {} }), /No value/);
});

test("medians per metric", () => {
  assert.equal(median([3, 1, 2]), 2);
  assert.equal(median([4, 1, 2, 3]), 2.5);
  assert.deepEqual(summarise([{ tbt: 900 }, { tbt: 100 }, { tbt: 200 }]), { tbt: 200, noisy: ["tbt"] });
  assert.deepEqual(summarise([{ tbt: 150 }, { tbt: 100 }, { tbt: 200 }]), { tbt: 150, noisy: [] });
});

test("judge: everything fails on a good machine with 3 runs", () => {
  const { fails, warns } = judge(over, { runs: 3, ci: false });
  assert.equal(fails.length, 4);
  assert.equal(warns.length, 0);
});

test("judge: timings only warn with 1 run, in CI, or on a slow machine", () => {
  for (const [result, ctx] of [
    [over, { runs: 1, ci: false }],
    [over, { runs: 3, ci: true }],
    [{ ...over, benchmark: 400 }, { runs: 3, ci: false }],
    [{ ...over, benchmark: undefined }, { runs: 3, ci: false }],
    [{ ...over, noisy: ["lcp", "tbt"] }, { runs: 3, ci: false }],
  ]) {
    const { fails, warns } = judge(result, ctx);
    assert.deepEqual(fails.map((f) => f.split(" ")[0]), ["CLS", "KiB"]);
    assert.equal(warns.length, 2);
  }
});

test("judge: within budget is clean", () => {
  assert.deepEqual(judge({ lcp: 2000, cls: 0, tbt: 100, kib: 900, benchmark: 1500 }, { runs: 3, ci: false }),
    { fails: [], warns: [] });
});
