---
title: 21 Dec after-run sheet
purpose: Run sheet and blank result sheets for the 21 Dec "after" visibility run (issue 189), so the morning goes straight to asking questions
read_when: the 21 Dec after run, or planning it
updated: 2026-12-11
status: ready
owner: Johan
---

The method is `docs/baseline/protocol.md`, unchanged: 12 questions word for word (`docs/baseline/questions.md`), 6 engines, 5 fresh runs each, 360 checks. This sheet only makes it quicker. If it and the protocol ever differ, the protocol wins.

## Before the day (by Fri 18 Dec)
- [ ] Block 21 Dec morning in the calendar: the baseline took most of two days, partly because of the Gemini limit.
- [ ] Johan is logged in to ChatGPT, Gemini, Google, Perplexity, Claude and Bing Webmaster Tools in Chrome.
- [ ] Gemini free tier stopped the baseline after 54 checks ("Limit reached"). Start Gemini first, so a limit hit leaves time to finish after the reset; record any check run late, as the baseline did.
- [ ] 21 Dec has a hard stop in the late afternoon, and the baseline took most of two days. Start by 8:00, not at the scheduled task's 10:30, and keep every check on the same NZ connection: a check run later from outside NZ isn't comparable (answers and google.co.nz results depend on location). If checks are left at the stop, record them as not run rather than run them elsewhere.
- [ ] Decide D32 (open: keep or revisit the 30-of-360 threshold) and D33 (proposed: an optional, separate brand and job-software question set) before the day. Neither changes the 360 protocol checks; the D33 set, if run, goes after them and in its own file, never in the D17 count.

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

Quick count once all six sheets are filled (Git Bash, from the repo root):

```bash
for f in docs/plans/after-run-2026-12-21/*.csv; do printf "%s %s\n" "$(basename $f .csv)" "$(cut -d, -f4 $f | grep -cx y)"; done
```

## Same day
- Bing Webmaster Tools, AI Performance: Copilot citations (before: 0 over 3 months, 7 Dec).
- Remind Johan to read "How did you hear about us?" in Netlify Forms (D35).
- Results note in `docs/sweeps/2026-12-21-after-run.md`: what moved, which engines, which pages were cited, what changes in January; if D17 is missed, follow the end-to-end plan's "If the 21 Dec run misses D17" section.
