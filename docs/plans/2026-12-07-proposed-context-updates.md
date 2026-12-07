---
title: Proposed context updates after Ivan's 5 to 7 Dec merges
purpose: Decision-log rows and doc changes to apply once Ivan answers, so decisions.md matches what's live
read_when: Ivan answers the 2026-12-07 questions in status.md, or editing decisions.md
updated: 2026-12-08
audience: [Johan, agents]
status: done
stability: changing
owner: Johan
supersedes: none
---

Ivan merged PRs 159 to 172 straight into `main` (5 to 7 Dec). Some of the live copy differs from settled decisions. `decisions.md` is edited by proposal only (AGENTS.md), and a row can only be marked settled when Ivan's own words decide it. So nothing here is applied yet. Each row waits on the matching question in `docs/status.md` (Questions for Ivan, 2026-12-07). Changing a settled decision needs an independent review (judge-review) before it is merged.

Outcome (2026-12-08): Ivan answered on 2026-12-07 (Slack DM). Applied as D70 to D74, not D68 to D72, because PR 178 took D68 and D69 first. D68 here became D70 (price removed, D06 stands, not replaced), D69 became D71 (five years), D70 became D72, D71 became D73, D72 became D74.

## Proposed rows (numbers taken when applied)

| id | topic | proposed text | state until Ivan answers | depends on |
|---|---|---|---|---|
| D68 | Published price | Business Essentials may be shown as "NZ$6,000 with a 50% deposit" on site pages and in the Organization schema `Offer`. It replaces D06's "no prices on the site" for this one figure, and changes D45 so it no longer keeps every Flow State price off public pages. Other prices and all percentages stay off | open (the live pages don't match D06 and D45) | question 1 |
| D69 | Years figure | The electrical company behind Flow State has been automating its own business for "five years" (replacing D13's "six years") | open: D13 stays the sourced figure until Ivan confirms | question 2 |
| D70 | Business-size claim | "About a year of work from one-man bands up to 60-person companies" (`/ai-by-business-size/`) may be published | open: no source yet | question 3 |
| D71 | December pages | The new URLs from PRs 160 to 172 (about 18) are an exception to D30's four-a-month cap, like D58 and D67; D30 itself unchanged (or: D30 revised, per Ivan) | open | question 4 |
| D72 | Release route | Whether site PRs still go through `staging` (D47) when Ivan merges them himself | open | question 5 |

## Other updates once answered

- update `docs/decisions.md`: if Ivan confirms "six years", flag the live "five years" copy as a fix (PR into `staging`). If he drops the price, flag the NZ$6,000 lines (listed in status.md question 1) for removal.
- update `docs/mvp-plan.md`: no change needed; the 21 Dec run and D17's threshold are unaffected.
- add `docs/data/2026-12/`: save the Search Console export (6 Nov to 5 Dec) used for PR 170, if Ivan or Johan has it.
- update `docs/backlog.md`: mark rows the new pages already answer (Fergus/Tradify, job software, ServiceM8, AI for trades) so they aren't written twice.
