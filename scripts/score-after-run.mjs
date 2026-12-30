// Score the 21 Dec "after" visibility run (docs/baseline/protocol.md, D17, D23, D37).
// Reads the six engine sheets, checks they are complete, and prints Markdown tables
// for docs/sweeps/2026-12-21-after-run.md. Local only: no network, no dependencies.
//
// Usage (repo root): node scripts/score-after-run.mjs [folder] [earlier folder]
// With an earlier folder, the wins table also shows where each question won then.
// Default folder: docs/plans/after-run-2026-12-21
// Exit code 1 if any sheet is missing, short, repeats a row or has an invalid flowstate_named value.

import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ENGINES = ["chatgpt", "gemini", "google-ai-overviews", "perplexity", "claude", "bing-ai-answer"];
const QUESTIONS = 12, RUNS = 5, PER_ENGINE = QUESTIONS * RUNS;
const PASS_CHECKS = 30, PASS_ENGINES = 3; // D17
const WIN_RUNS = 3; // a win: one question on one engine named in at least 3 of 5 runs (visibility plan, 23 Dec)
const VALID = new Set(["y", "name only", "n"]);
const SITE = "flowstate.net.nz";

// RFC 4180 CSV: quoted fields may hold commas, quotes ("") and newlines.
export function parseCsv(text) {
  const rows = []; let row = [], field = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') q = false;
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some((f) => f !== "")) rows.push(row);
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h.trim(), (r[i] ?? "").trim()])));
}

const split = (s) => s.split(";").map((x) => x.trim()).filter((x) => x && x.toLowerCase() !== "none shown");
const host = (u) => { try { return new URL(u.startsWith("http") ? u : `https://${u}`).hostname.replace(/^www\./, ""); } catch { return u; } };

export function score(folder) {
  const problems = [], perEngine = [], competitors = new Map(), sourceHosts = new Map(), ourPages = new Map(), named = [];
  for (const e of ENGINES) {
    const f = join(folder, `${e}.csv`);
    if (!existsSync(f)) { problems.push(`${e}: sheet missing`); continue; }
    const rows = parseCsv(readFileSync(f, "utf8"));
    if (rows.length !== PER_ENGINE) problems.push(`${e}: ${rows.length} rows, expected ${PER_ENGINE}`);
    let y = 0, nameOnly = 0, blank = 0, noAnswer = 0;
    const qs = new Map(), seen = new Set();
    for (const r of rows) {
      const key = `${r.question} run ${r.run}`;
      if (r.question && seen.has(key)) problems.push(`${e} ${key}: row appears twice`);
      seen.add(key);
      const v = (r.flowstate_named || "").toLowerCase();
      if (!v) { blank++; continue; }
      if (!VALID.has(v)) { problems.push(`${e} ${r.question} run ${r.run}: "${r.flowstate_named}" is not y, name only or n`); continue; }
      if (v === "y") { y++; qs.set(r.question, (qs.get(r.question) || 0) + 1); }
      if (v === "name only") nameOnly++;
      if (/no ai answer/i.test(r.note || "")) {
        noAnswer++;
        if (v !== "n") problems.push(`${e} ${r.question} run ${r.run}: "${v}" but the note says no AI answer`);
      }
      if (v !== "n") named.push({ engine: e, question: r.question, run: r.run, value: v, note: r.note || "" });
      if (v === "y" && !r.note) problems.push(`${e} ${r.question} run ${r.run}: "y" with no link or deciding words in note`);
      for (const c of split(r.names_cited || "")) competitors.set(c, (competitors.get(c) || 0) + 1);
      for (const s of split(r.sources || "")) {
        const h = host(s);
        sourceHosts.set(h, (sourceHosts.get(h) || 0) + 1);
        if (h === SITE || h.endsWith(`.${SITE}`)) ourPages.set(s, (ourPages.get(s) || 0) + 1);
      }
    }
    if (blank) problems.push(`${e}: ${blank} rows with flowstate_named blank`);
    perEngine.push({ e, rows: rows.length, y, nameOnly, noAnswer, questions: [...qs.keys()].sort((a, b) => a.slice(1) - b.slice(1)), wins: [...qs].filter(([, n]) => n >= WIN_RUNS).map(([q]) => q), answered: rows.length - blank });
  }
  const total = perEngine.reduce((a, p) => a + p.y, 0);
  const enginesWithY = perEngine.filter((p) => p.y > 0).length;
  return { problems, perEngine, total, enginesWithY, pass: total >= PASS_CHECKS && enginesWithY >= PASS_ENGINES, competitors, sourceHosts, ourPages, named };
}

// Baseline 2026-11-23/24 (docs/baseline/README.md): per-check rows kept only for Gemini,
// so the comparison is per engine and by competitor name, not per question.
export const BASELINE = {
  y: { chatgpt: 0, gemini: 0, "google-ai-overviews": 0, perplexity: 0, claude: 0, "bing-ai-answer": 0 },
  nameOnly: { chatgpt: 0, gemini: 4, "google-ai-overviews": 0, perplexity: 0, claude: 0, "bing-ai-answer": 0 },
  competitors: ["Automate AI", "Stride AI", "Ez-AI", "Sophiie", "TradieCall", "Talkify", "Wisely", "Hyper Digital", "e2e Ltd", "Torque AI", "Fylo", "H3llo", "FirstVoice"],
};

const norm = (n) => n.toLowerCase().replace(/[^a-z0-9]/g, "");
export function compare(r, base = BASELINE) {
  const engines = r.perEngine.map((p) => ({ e: p.e, yBefore: base.y[p.e] ?? 0, yAfter: p.y, nameOnlyBefore: base.nameOnly[p.e] ?? 0, nameOnlyAfter: p.nameOnly }));
  const after = new Map(); // spellings like "Ez-AI" and "EZ AI" count as one name
  for (const [c, n] of r.competitors) { const k = norm(c), was = after.get(k); after.set(k, [was ? was[0] : c, (was ? was[1] : 0) + n]); }
  const kept = [], gone = [];
  for (const c of base.competitors) (after.has(norm(c)) ? kept.push(`${c} (${after.get(norm(c))[1]})`) : gone.push(c));
  const baseSet = new Set(base.competitors.map(norm));
  const fresh = top(new Map([...after].filter(([k]) => !baseSet.has(k)).map(([, v]) => v)), 1e9).map(([c, n]) => `${c} (${n})`);
  return { engines, kept, gone, fresh };
}

/** Engines that win each question, Q1 to Q12. Engines with no filled rows don't count as run. */
export function winTable(r) {
  const questions = Array.from({ length: QUESTIONS }, (_, i) => `Q${i + 1}`)
    .map((q) => ({ q, engines: r.perEngine.filter((p) => p.wins.includes(q)).map((p) => p.e) }));
  const enginesRun = r.perEngine.filter((p) => p.answered > 0).length;
  return { questions, total: questions.reduce((a, x) => a + x.engines.length, 0), of: enginesRun * QUESTIONS, withWin: questions.filter((x) => x.engines.length).length };
}

const top = (m, n) => [...m].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, n);

function report(r, before) {
  const out = [];
  out.push("## Result (D17)", "");
  out.push(`Flow State named (\`y\`, D23) in **${r.total} of ${ENGINES.length * PER_ENGINE}** checks, on **${r.enginesWithY} of ${ENGINES.length}** engines. Pass needs ${PASS_CHECKS} checks on ${PASS_ENGINES} engines: **${r.pass ? "pass" : "not met"}**. Baseline: 0 of 360, plus 4 name only on Gemini.`, "");
  out.push("| engine | rows | named (y) | name only | no AI answer | questions with y |", "|---|---|---|---|---|---|");
  for (const p of r.perEngine) out.push(`| ${p.e} | ${p.rows} | ${p.y} | ${p.nameOnly} | ${p.noAnswer} | ${p.questions.join(", ") || "none"} |`);
  const w = winTable(r), b = before && winTable(before);
  out.push("", "## Wins", "", `A win is one question on one engine named in at least ${WIN_RUNS} of ${RUNS} runs. This run: **${w.total} of ${w.of}**, on ${w.withWin} of ${QUESTIONS} questions.${b ? ` Earlier run: ${b.total} of ${b.of}, on ${b.withWin} questions.` : ""}`, "");
  out.push(`| question | wins on |${b ? " earlier run |" : ""}`, `|---|---|${b ? "---|" : ""}`);
  w.questions.forEach((x, i) => out.push(`| ${x.q} | ${x.engines.join(", ") || "none"} |${b ? ` ${b.questions[i].engines.join(", ") || "none"} |` : ""}`));
  const c = compare(r);
  out.push("", "## Before and after (D32 reading 1)", "", "Baseline 23-24 Nov 2026. Per-check rows were kept only for Gemini, so this compares per engine, not per question. It never changes pass or fail.", "");
  out.push("| engine | named (y) before | named (y) after | name only before | name only after |", "|---|---|---|---|---|");
  for (const x of c.engines) out.push(`| ${x.e} | ${x.yBefore} | ${x.yAfter} | ${x.nameOnlyBefore} | ${x.nameOnlyAfter} |`);
  out.push("", `Baseline competitors named again (count in this run): ${c.kept.join(", ") || "none"}.`, "");
  out.push(`Baseline competitors not named this run: ${c.gone.join(", ") || "none"}.`, "");
  out.push(`Names not in the baseline list: ${c.fresh.join(", ") || "none"}.`, "");
  out.push("D32 reading 2 (Bing Webmaster Tools AI Performance, Copilot citations, against 0 over 3 months on 7 Dec): fill in by hand.");
  out.push("", "## Flow State pages cited", "");
  out.push(r.ourPages.size ? top(r.ourPages, 50).map(([u, n]) => `- ${u}: ${n}`).join("\n") : "None.");
  out.push("", "## Checks that named Flow State", "");
  out.push(r.named.length ? ["| engine | question | run | value | note |", "|---|---|---|---|---|", ...r.named.map((x) => `| ${x.engine} | ${x.question} | ${x.run} | ${x.value} | ${x.note.replace(/\|/g, "/")} |`)].join("\n") : "None.");
  out.push("", "## Competitors named most (top 15)", "");
  out.push(r.competitors.size ? top(r.competitors, 15).map(([c, n]) => `- ${c}: ${n}`).join("\n") : "None recorded.");
  out.push("", "## Source sites cited most (top 15)", "");
  out.push(r.sourceHosts.size ? top(r.sourceHosts, 15).map(([h, n]) => `- ${h}: ${n}`).join("\n") : "None recorded.");
  return out.join("\n");
}

if (process.argv[1]?.endsWith("score-after-run.mjs")) {
  const r = score(process.argv[2] || "docs/plans/after-run-2026-12-21");
  if (r.problems.length) console.log(`## Sheet problems (${r.problems.length})\n\n${r.problems.map((p) => `- ${p}`).join("\n")}\n`);
  const before = process.argv[3] ? score(process.argv[3]) : null;
  if (before?.problems.length) console.log(`## Earlier run: sheet problems (${before.problems.length})\n\n${before.problems.map((p) => `- ${p}`).join("\n")}\n`);
  console.log(report(r, before));
  process.exitCode = r.problems.length ? 1 : 0;
}
