---
title: NZ rerun sheets, early 2027
purpose: Blank result sheets and steps for repeating the visibility run from New Zealand, so it can be compared with the 23 December run made from Australia
read_when: running the visibility check from NZ, or comparing it with the December run
updated: 2026-12-30
status: ready, date not set (Johan)
owner: Johan
---

The method is `docs/baseline/protocol.md`, unchanged; how to fill each column is in `docs/plans/after-run-2026-12-21/README.md`, "On the day". The reasons for a rerun and the tips on running it are in `docs/plans/2026-12-23-visibility-improvement-plan.md`, "The Auckland rerun". Don't fill the December sheets again: those results stay as they are.

## Before starting

- [ ] The connection is in New Zealand, with no VPN.
- [ ] Write down the date and the commit live on production. The 28 December release changed 47 pages, so this tests a different site from the 23 December run.
- [ ] Look in Perplexity's saved memories for Flow State and note what is there. Change nothing first: the baseline used the same account.

## Running it

- [ ] Fill the six sheets here, 60 rows each. Add the date to each row.
- [ ] Two engines at a time: Gemini with Bing, Google with Perplexity, then ChatGPT.
- [ ] Claude is blocked in the browser tool. Johan asks its 60 by hand, or they are recorded as not run.
- [ ] Then the 36 brand questions into `brand-set.csv`; the questions are in `docs/plans/after-run-2026-12-21/brand-questions.md`.

## Scoring

```bash
node scripts/score-after-run.mjs docs/plans/nz-rerun-2027 docs/plans/after-run-2026-12-21
```

The second folder adds the December results to the wins table. December: 11 of 60 wins, on 6 of 12 questions, five engines run. Late February target: 18 of 60, on 9 questions. The December sheets have 60 blank Claude rows, so the script always reports that one problem for the earlier run.
