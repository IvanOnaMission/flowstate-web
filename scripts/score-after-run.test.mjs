import assert from "node:assert/strict";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { compare, score, winTable } from "./score-after-run.mjs";

const ENGINES = ["chatgpt", "gemini", "google-ai-overviews", "perplexity", "claude", "bing-ai-answer"];

/** Six made-up sheets of 60 rows: ys[i] rows of engine i name Flow State. */
function run(t, ys, { edit = (engine, rows) => rows, eol = "\n", bom = "" } = {}) {
  const dir = mkdtempSync(join(tmpdir(), "after-run-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  ENGINES.forEach((engine, i) => {
    const rows = ["date,question,run,flowstate_named,names_cited,note,sources"];
    for (let k = 0; k < 60; k++) {
      const y = k < (ys[i] ?? 0);
      rows.push(`2026-12-21,Q${Math.floor(k / 5) + 1},${(k % 5) + 1},${y ? "y" : "n"},"Ez-AI; Wisely",${y ? '"named, with link"' : ""},https://www.flowstate.net.nz/a/`);
    }
    writeFileSync(join(dir, `${engine}.csv`), bom + edit(engine, rows).join(eol) + eol);
  });
  return score(dir);
}
const onClaude = (fn) => ({ edit: (engine, rows) => (engine === "claude" ? fn(rows) : rows) });

test("D17: 30 checks on 3 engines passes; 29, or 2 engines, does not", (t) => {
  assert.equal(run(t, [10, 10, 10]).pass, true);
  assert.equal(run(t, [10, 10, 9]).pass, false);
  assert.equal(run(t, [15, 15]).pass, false);
});

test("sheets saved by Excel (BOM, CRLF, capital Y) score the same", (t) => {
  const r = run(t, [10, 10, 10], { eol: "\r\n", bom: "﻿", edit: (e, rows) => rows.map((x) => x.replace(",y,", ",Y,")) });
  assert.equal(r.total, 30);
  assert.deepEqual(r.problems, []);
});

test("reports a repeated row", (t) => {
  const r = run(t, [10, 10, 10], onClaude((rows) => [...rows.slice(0, -1), rows[1]]));
  assert.deepEqual(r.problems, ["claude Q1 run 1: row appears twice"]);
});

test("reports a y where the note says there was no AI answer", (t) => {
  const r = run(t, [], onClaude((rows) => rows.map((x, i) => (i === 1 ? "2026-12-21,Q1,1,y,,no AI answer," : x))));
  assert.equal(r.problems.length, 1);
  assert.match(r.problems[0], /no AI answer/);
});

test("reports a sheet saved with semicolons", (t) => {
  const r = run(t, [], onClaude((rows) => rows.map((x) => x.replaceAll(",", ";"))));
  assert.deepEqual(r.problems, ["claude: 60 rows with flowstate_named blank"]);
});

test("before and after: baseline per engine, and competitors kept, gone and new", (t) => {
  const r = run(t, [2], onClaude((rows) => rows.map((x, i) => (i === 1 ? x.replace('"Ez-AI; Wisely"', '"EZ AI; NewCo"') : x))));
  const c = compare(r);
  assert.deepEqual(c.engines[0], { e: "chatgpt", yBefore: 0, yAfter: 2, nameOnlyBefore: 0, nameOnlyAfter: 0 });
  assert.equal(c.engines[1].nameOnlyBefore, 4);
  assert.ok(c.kept.includes("Ez-AI (360)"));
  assert.ok(c.gone.includes("Sophiie"));
  assert.deepEqual(c.fresh, ["NewCo (1)"]);
});

test("wins: 3 of 5 runs is a win, 2 is not, and an engine that was not run is left out", (t) => {
  const r = run(t, [8, 7], onClaude((rows) => rows.map((x, i) => (i ? x.replace(",n,", ",,") : x))));
  const w = winTable(r);
  assert.deepEqual(w.questions[0], { q: "Q1", engines: ["chatgpt", "gemini"] });
  assert.deepEqual(w.questions[1], { q: "Q2", engines: ["chatgpt"] });
  assert.deepEqual([w.total, w.of, w.withWin], [3, 60, 2]);
});
