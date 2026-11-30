---
title: Plan, backlog triage and Jordan's next questions
purpose: How Johan marks the 15 backlog rows build, park or reject, picks December's pages, and sends Jordan the build rows
read_when: triaging docs/backlog.md, sending Jordan questions, planning December's publishing weeks
updated: 2026-11-30
audience: [Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Post 2 (`/blog/key-person-risk-in-ai-automations/`, backlog J1) is in `staging` and releases Mon 7 Dec: page 1 of December's 4 (D30, proposed). This plan is the recommendation only. Johan's marks in the `triage` column of `docs/backlog.md` are the decision (D03). Nothing is sent by an agent.

## 1. Recommended marks (Johan overrides any of them)

Rule used: build only rows that (a) Jordan can answer from his own work, (b) need nothing from Ivan, (c) don't fail the D30 similarity check against live pages or posts 1 and 2. Everything else is park. Reject nothing yet: rejected rows never resurface, and no row is clearly wrong. Row 6 is the nearest reject candidate (D 2, covered by row 1 plus improvement I1).

| # | page | score | mark | reason |
|---|---|---|---|---|
| 1 | Which job software can you automate? | 125 | **build** | Top score, GSC already shows "job management" at #26. Sourced (D24, D25 h to j). Jordan runs his own Simpro business. Keep it to what each product lets Flow State automate, not a review. |
| 2 | AI phone answering for electricians | 60 | park | Post 1 now owns this subject (the old page 301s to it; I2 done differently, D44 to D46). Same intent, so a new page fails the dedupe and D30 similarity check. Re-check "ai answering for electricians nz" in the 7 Dec sweep; if post 1 doesn't rank for it, add an electricians section to post 1 instead. |
| 3 | Fergus or Tradify: what you can automate | 45 | **build** (third, conditional) | Sourced (D25 h, j), no Ivan dependency. Overlaps row 1, so it goes after row 1 and only if `check:posts` similarity passes with product names removed. Drop to January if it fails. |
| 4 | Is AI worth it for a trade business? | 45 | **build** | Sourced (D25 l, m, n). Jordan is "Partner, Business Strategy", so it is his voice. D45 lets him use his own business data and third-party research figures. Gate 2 (naming): name Flow State inside each claim. Scope it to the general value method, not the receptionist, or post 1 overlaps. |
| 5 | ServiceM8 vs Simpro | 45 | park | Proof pending: Ivan hasn't said whether Flow State has built on ServiceM8. Also overlaps rows 1 and 3. |
| 6 | Fergus vs Simpro | 30 | park | D 2, overlaps rows 1 and 3, and I1 covers the Simpro angle. |
| 7 | Tradify automation | 27 | park | Row 3 covers Tradify. Job-software family, D30 similarity risk. |
| 8 | Invoice follow-up automation | 27 | park | Waits on Ivan: does Flow State chase overdue invoices. |
| 9 | ServiceM8 automation | 27 | park | Waits on Ivan: ServiceM8 build and client example. |
| 10 | AI for plumbers in NZ | 27 | park | Waits on Ivan: a plumbing client example (D05 wants the page eventually). |
| 11 | AI automation for NZ trade businesses | 24 | park | Waits on Ivan: which trades Flow State has built for. The "D12 pending" note is stale: D42 settled that the Auckland business is Jordan's own, so wording must say that, not "client". Needs its own material or it fails D30 against `/`. |
| 12 | AI automation in Auckland | 24 | park | Waits on Ivan: the targeting decision (approved 2026-11-30, D56; Johan schedules it). Thin-page risk (D30). |
| 13 | AroFlo automation | 18 | park | Lowest score, no client example. Waits on Ivan's AroFlo answer. |
| 14 | Automatic review requests | 18 | park | No demand data. Add "google reviews tradie" to the next autocomplete pull. |
| 15 | AI for HVAC businesses | 18 | park | Estimate only. Waits on Ivan: HVAC example. |

## 2. December order and weeks

Dates are the Monday Weekly release (D47). A PR must be merged into `staging` before Monday 9:00 NZ. Answers need to be back about 4 days earlier to leave draft, claims check and preview.

| week (release) | page | note |
|---|---|---|
| Mon 7 Dec | J1 post 2 (already merged) | page 1 of 4 |
| Mon 14 Dec | row 1, job software | needs Jordan's answers by about Wed 9 Dec |
| Mon 21 Dec | row 4, is AI worth it | the 21 Dec visibility run happens the same day, so page 1 and 2 are the ones with time to be indexed; the run itself repeats the protocol unchanged |
| Mon 28 Dec | row 3, Fergus or Tradify | conditional (similarity); holiday week, may slip to Mon 4 Jan without breaking D30 |

That is 4 in December including post 2, at the D30 cap. If Ivan answers ServiceM8 early, row 5 can replace row 3, but never both in December (row 3, 5 and 6 rule). Jordan may answer in a different order; publish in the order his answers arrive, one release at a time.

## 3. The message to Jordan

Per SOP step 1: the build rows, each with searched wordings and its question pack. Steps for Johan, then agent:

1. Agent writes `docs/briefs/<slug>.md` for each build row from the template in `docs/briefs/README.md`: wordings, evidence, money page, and a short question pack (what he'd say to a tradie, one real job, any number and its source, what people get wrong, where it breaks).
2. Agent rewrites the draft reply (the 2026-11-26 draft is not in the repo; look in Johan's Slack drafts or write fresh) so it lists only the build rows. The draft for the recommended picks:

> Hi Jordan, thanks for post 2, it's in staging for the Monday 7 Dec release. Next ones, picked from the searched questions. Answer the ones you can from your own work, in your own words, and send the finished post or just the answers, whichever's easier. Order of preference is 1, 2, 3. For a 14 Dec release I'd need number 1 by about Wed 9 Dec.
>
> 1. Which job software can you automate? Searched as: "job management systems", "job management", "best job management software for electricians nz", "what is the best job management software for tradies", "fergus integration". Angle: what each product lets us automate (Simpro, Fergus, AroFlo, Tradify, any), not a product review.
> 2. Is AI worth it for a trade business? Searched as: "is ai worth it for a trade business nz", "do i need ai in my business", "how can ai help small businesses", "is ai automation nz legit". Angle: how a tradie works out the value, and what AI can't do. No Flow State prices or results (D06); your own business data and published research are fine with a source (D45).
> 3. Fergus or Tradify: what can you automate? Searched as: "fergus or tradify", "tradify vs fergus", "fergus vs tradify nz", "fergus vs tradify cost nz". Angle: only the automation side; keep it separate from number 1.
>
> If you have a question of your own, send it as: Question (exact searched words) / Where it came from, with date / Related questions people also ask, one per line.

3. Johan reads it, edits and sends it himself. No agent sends it.

## 4. Rows that wait on Ivan

2026-11-30: answered (D49 to D56). Row 12 approved (D56); rows 10 and 15 stay parked, no plumbing or HVAC clients yet (D52); rows 5, 8, 9, 11 and 13 wait on the follow-up drafted in `docs/status.md`. The text below is as written before the answers.

Rows 5, 8, 9, 10, 11, 12, 13 and 15 (and the D12 wording on 14). Their questions are already in the Ivan message Johan is sending separately (the "Backlog (draft, not sent)" lines in `docs/status.md`, Questions for Ivan): ServiceM8 build (5, 9), overdue invoices (8), plumbing or HVAC client (10, 15), which trades (11), AroFlo (13), Auckland targeting (12), plus the five prospect questions. Don't re-ask. When Ivan answers, re-score the matching rows (his answers add 1 to Demand) and re-triage in January.

## 5. Doc updates after Johan's go

All direct edits (backlog and status are `direct`):

- `docs/backlog.md`: fill the `triage` column with Johan's marks; status line becomes "triaged 2026-12-01 (Johan)"; `updated` date; J1 becomes "published 2026-12-07" after the release; note the stale D12 wording on rows 11, 12, 14 (D42); note in the Ivan draft that the five questions are sent, once Johan confirms; add "google reviews tradie" and "ai for hvac nz" to the next pull note.
- `docs/briefs/<slug>.md`: one per build row.
- `docs/status.md` Focus 6: triage done, which rows are build, the December weeks, message to Jordan sent (only after Johan says so), and the next step (answers back, `/seo-draft`).
- After each post publishes: the SOP step 7 checks, and the sweep note in `docs/sweeps/`.

Context updates proposed: none to stable docs. Open issue to flag, not fix: D30 and the 2-a-week pace are still proposed; Johan settles them under D03 when he wants them binding.
