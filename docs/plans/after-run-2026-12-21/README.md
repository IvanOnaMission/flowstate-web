---
title: 21 Dec after-run sheet
purpose: Run sheet and blank result sheets for the 21 Dec "after" visibility run (issue 189), so the morning goes straight to asking questions
read_when: the 21 Dec after run, or planning it
updated: 2026-12-18
status: ready
owner: Johan
---

The method is `docs/baseline/protocol.md`, unchanged: 12 questions word for word (`docs/baseline/questions.md`), 6 engines, 5 fresh runs each, 360 checks. This sheet only makes it quicker. If it and the protocol ever differ, the protocol wins.

## Before the day (by Fri 18 Dec)
- [ ] Block 21 Dec morning in the calendar: the baseline took most of two days, partly because of the Gemini limit.
- [ ] Johan is logged in to ChatGPT, Gemini, Google, Perplexity, Claude and Bing Webmaster Tools in Chrome.
- [ ] Gemini free tier stopped the baseline after 54 checks ("Limit reached"). Start Gemini first, so a limit hit leaves time to finish after the reset; record any check run late, as the baseline did.
- [ ] 21 Dec has a hard stop in the late afternoon, and the baseline took most of two days. Start by 8:00, not at the scheduled task's 10:30, and keep every check on the same NZ connection: a check run later from outside NZ isn't comparable (answers and google.co.nz results depend on location). If checks are left at the stop, record them as not run rather than run them elsewhere.
- [x] D32 and D33 settled (18 Dec). D32 keeps the 30-of-360 pass mark and adds two readings beside it (see Scoring). D33 runs a separate brand set on 22 or 23 Dec (see Brand set). Neither changes the 360 protocol checks.

## On the day
1. Per engine, set the mode in the protocol's table (Temporary Chat with personalisation off, Temporary chat, normal search on google.co.nz, logged in, incognito with web search, Bing AI answer).
2. Ask each question exactly as written, five fresh runs (a new chat or search each time).
3. Fill the engine's sheet in this folder (`chatgpt.csv`, `gemini.csv`, `google-ai-overviews.csv`, `perplexity.csv`, `claude.csv`, `bing-ai-answer.csv`; 60 rows each, already numbered):
   - `flowstate_named`: `y`, `name only` or `n` under D23. For `y` and `name only`, put the link or the deciding words in `note`. Johan makes the call.
   - `names_cited`: competitors named, separated by "; ".
   - `sources`: the URLs the answer shows, in order, separated by "; "; `none shown` if there are none (D37).
   - Bing with no AI answer: `n`, note `no AI answer` (the baseline had none on 5 of 12 questions).
4. When an engine is done, append its 60 rows to `docs/baseline/results/<same name>.csv` (create the file if it isn't there; for Gemini, add the `sources` column to the existing header and leave it blank on baseline rows).

## Scoring (D17)
Pass: Flow State named (`y`) in at least 30 of 360 checks, on at least 3 of the 6 engines. Baseline: 0 of 360, plus 4 name only on Gemini.

Also report, beside the pass or fail and never changing it (D32):
1. Checks named (`y`) and name only, per engine, against the baseline's 0 named and 4 name only (Gemini). The script's per-engine table has these.
2. Bing Webmaster Tools, AI Performance: Copilot citations, against 0 over 3 months (7 Dec). See Same day.

Score once all six sheets are filled (from the repo root). The scorer is on PR 278, not yet merged; until it is, switch to its branch first (the sheets are on staging, so copy the filled sheets over or point the script at their folder):

```bash
git switch claude/site-audit-script
node scripts/score-after-run.mjs [folder with the six filled sheets]
```

It checks every sheet first (60 rows, `flowstate_named` only `y`, `name only` or `n`, a note on every `y`) and lists any problem at the top, with exit code 1. Then it prints the D17 result, a per-engine table, the Flow State pages cited, every check that named Flow State, and the competitors and source sites named most. Its **Before and after** section is reading 1 above: named and name only per engine against the baseline, and which of the baseline's 13 competitors were named again, which weren't, and which names are new. Paste the tables into `docs/sweeps/2026-12-21-after-run.md` (a fill-in copy is already there, with the baseline numbers). It reads quoted CSV fields, so commas in `note` or `sources` are safe (the old `cut -d,` count was not).

## Same day
The Weekly release runs at 9:17 NZDT (backup 12:17), likely mid-run. As of 20 Dec it publishes Jordan's post `/blog/keep-your-data-safe-while-using-ai/` (PR 289), changes the noindex `/playbook-free/` quiz (PR 290) and adds one sentence with two internal links to the Auckland page. Engines won't have crawled a new post within hours, so the run carries on; note the time it went live in the results note.

- Bing Webmaster Tools, AI Performance: Copilot citations (before: 0 over 3 months, 7 Dec).
- Remind Johan to read "How did you hear about us?" in Netlify Forms (D35).
- Results note in `docs/sweeps/2026-12-21-after-run.md` (with the D32 readings next to the D17 result): what moved, which engines, which pages were cited, what changes in January; if D17 is missed, follow the end-to-end plan's "If the 21 Dec run misses D17" section.

## Brand set (D33), 22 or 23 Dec
Not on the 21st, and only after the 360 checks are done. Not part of the D17 count.
1. Questions: `brand-questions.md` in this folder, word for word.
2. Same 6 engines and modes as the protocol, one run per question per engine (36 checks), from the same NZ connection.
3. Fill `brand-set.csv` (36 rows, already numbered): `flowstate_mentioned` `y` or `n`; `accurate` `y`, `partly` or `n` against the checks in `brand-questions.md`; the wrong or deciding words in `note`; `sources` as in the main run.
4. Add a short "Brand set" section to `docs/sweeps/2026-12-21-after-run.md`: how many of 36 mentioned Flow State, how many were accurate, and every wrong claim, quoted.
