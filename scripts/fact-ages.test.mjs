import assert from "node:assert/strict";
import test from "node:test";
import { checkedDates, factAges } from "./fact-ages.mjs";

test("finds the checked and read dates a visitor sees, oldest first", () => {
  assert.deepEqual(checkedDates('"Last checked: 21 December 2026. API docs, read on 7 December 2026, checked 7 December 2026"'), ["2026-12-07", "2026-12-21"]);
});

test("ignores publication dates, comments and the claims notes", () => {
  const source = `/** checked 1 December 2026 */\n// read 2 December 2026\n  intro: "Announced 13 September 2026",\n  claims: [\n    "read 3 December 2026",\n  ],\n};`;
  assert.deepEqual(checkedDates(source), []);
});

test("reads a post saved with Windows line endings", () => {
  assert.deepEqual(checkedDates('  intro: "Read 9 December 2026",\r\n  claims: [\r\n    "read 3 December 2026",\r\n  ],\r\n'), ["2026-12-09"]);
});

test("flags pages past the limit and lists the oldest first", () => {
  const rows = factAges([
    { name: "new", source: "read 30 December 2026" },
    { name: "none", source: "no date" },
    { name: "edge", source: "read 1 December 2026" },
    { name: "old", source: "read 30 November 2026" },
  ], "2026-12-31", 30);
  assert.deepEqual(rows.map(({ name, days, due }) => [name, days, due]), [["old", 31, true], ["edge", 30, false], ["new", 1, false]]);
});
