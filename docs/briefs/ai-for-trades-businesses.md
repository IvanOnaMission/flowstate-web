---
title: Brief, AI for trades businesses (all trades, row 11)
purpose: What the expanded all-trades page must answer, which trades it may name, what it feeds, and what Ivan supplies
read_when: expanding `/ai-for-trades-businesses/`, or interviewing Ivan for it
updated: 2026-12-12
audience: [Johan, agents]
status: draft
stability: changing
owner: Johan
supersedes: none
---

Backlog row: 11 (score 24), parked; brief written 2026-12-10 on Johan's request, still needs his go to build
Main searched question (exact words): best AI automation company for tradies in New Zealand (baseline Q2)
Slug: `/ai-for-trades-businesses/` (live, expanded in place)        H1: AI for trades businesses in New Zealand (kept)
Money page: `/services/`        Secondary: `/ai-use-cases-for-trades/`
Why that money page: row 11's backlog entry (2026-11-26); `/services/` is where the trades-wide offer is described.
Linked from: already linked from `/ai-automation-cost/`, `/ai-for-electricians/`, `/ai-for-tradies-nz/`, `/guides/` and `llms.txt`. Add one inline link from `/services/` (anchor: AI for trades businesses).
Demand evidence: string exists: autocomplete, 26 Nov ("ai automation for tradies", "best ai for tradies", "ai tools for tradies", "best ai for tradesmen"; no volume). Q2 is a baseline question, so the 21 Dec after run measures it.
Scores: D 2 G 4 F 3 = 24        Proof gate: pass for the trades named below (D13, D53, D59); fail for any other trade
Gate likely to fail: 3, similarity with `/ai-for-tradies-nz/` and `/ai-consultant-for-trades-nz/` (see Dedupe); 1, retrieval (unmeasured)
Publishing: an improvement to a live page, so outside D30's cap of four new pages a week (D80). Johan's call when (D03). Before the 21 Dec after run only if Ivan's answers are in by about 16 Dec; otherwise January. Lives at the existing URL; no new route, no redirect.

**The pasted premise was stale.** The request said Q2 has "no page" and the page waits for January. `/ai-for-trades-businesses/` has been live since November, is indexed (sweep 7 Dec) and is already the all-trades page, at about 250 words. Row 11 is therefore an expansion of that page, not a new one. Backlog A1 (delete the old redirect if row 11 is built at that slug) needs no action: the page lives at the slug already.

## Trades the page may name

Only trades Flow State has built for, as the request asks:

| trade | may say | source |
|---|---|---|
| Electrical | Flow State has built for electrical businesses; the three client examples (one-man business, specialised job management, AI Foundation used daily for quoting); "over 10 hours a week" for the one-man business; the electrical company behind Flow State has automated its own work for five years | D53, D59(c), D71, D13 |
| Welding | Flow State "is helping a welding company". Present tense, no result, no name, until Ivan answers Q2 to Q4 below | D59(c) |
| Electrical (Jordan's own) | Jordan's own Auckland electrical business runs through AI and saves over 35 hours a week of admin; it is Jordan's business, never a client | D54(c), D42 |

Not named on this page: plumbing, HVAC, roofing, landscaping, or any other trade. D05 and D52 would allow naming plumbing and HVAC as trades served, but this brief is stricter on purpose: a "best company for tradies" page that lists trades reads as a client list. The page says "any trade business" for the rest.

Fix on the live page, whatever else happens: the FAQ answer "A builder, a plumber and an electrician can share that pattern" and the intro line "builders, plumbers and electricians" name plumbing next to client trades. Reword both to "an electrical business or a welding shop", or to "any trade". The builders guide link stays (it is a guide, not a client claim). Done 2026-12-10 (PR 221, Johan's go): both lines now name an electrical business and a welding shop.

## Questions the page answers

- "best ai automation company for tradies nz" (Q2): the H1 stays; a new H2 answers how to choose who sets it up, not a self-ranked list (the playbook rules out self-ranked "best of" lists)
- "ai automation for tradies": H2, what it covers across trades (D59(a): marketing, client management, admin, retention, not only quoting)
- "best ai for tradies", "ai tools for tradies", "best ai for tradesmen": one H2, built-in AI in the job software versus a setup across the whole business (D54(b), worded as how the setup differs, never a ranking)
- "what differs by trade": H2 from Ivan's Q5 answer (certificates and compliance, quoting, job length)
- Existing four FAQs: kept, reworded per the fix above

Dedupe and similarity: run the check against `/ai-for-tradies-nz/` (the map of pages), `/ai-consultant-for-trades-nz/` (who sets it up), `/ai-for-electricians/` and `/`. The "how to choose who sets it up" H2 overlaps `/ai-consultant-for-trades-nz/` most: either keep it to three lines and link there, or move the choosing questions there and keep this page on what changes by trade. Decide at draft time from the check result.

## Pages that rank now

From the backlog gap table (2026-11-26), reference only, nothing quoted or paraphrased: automateai.co.nz `/industries/construction/`, strideai `/tradesandconstruction/`, ez-ai `/ai-for-construction-nz`. All three are construction-wide pages. None names a trade client with a result, which is the gap this page fills with sourced electrical examples.

## Proof

D13 (10+ clients), D71 (five years, the electrical company's), D14 (any job software), D25 (each capability line traced), D39 (runs on the client's own accounts), D53 (three electrical examples, "over 10 hours a week"; names only in the page that uses them, never in this brief), D54 (how it works; whole-business context; Jordan's 35 hours), D59 (not only quoting; welding; no ServiceM8 or AroFlo build), D38 (free 30-minute call), D41 (no training sessions). No prices or percentages (D06). Brand "Flow State" (D43).

## Question pack

For Ivan, one at a time (`/seo-interview`). Answers recorded word for word in `docs/interviews/`. Anything new he says about a client becomes a proposed D-row before it goes on the page.

Q1. When a tradie who isn't an electrician asks if Flow State can help, what do you say first?
Q2. The welding company: what are you setting up for them, and what was the first task you took off them?
Q3. Can the page call it "a welding company Flow State is working with", or does it need to wait until something is live?
Q4. Has the welding work shown anything you didn't see with the electrical clients?
Q5. What changes from one trade to another: the quoting, the certificates, the job length, the software? One example per trade you've worked in.
Q6. Which trades would you be happy for the page to name as ones you work with today? (Only electrical and welding have a source now, D59.)
Q7. If a tradie is comparing two or three AI companies, what should they ask each one? (Feeds the "how to choose" H2; his own words, no ranking of others.)
Q8. Is there a trade you'd say no to, or one that's a poor fit right now?

## How we'll check it worked

- Similarity check passes against the four pages above before merge.
- Grep the page for "plumb", "HVAC", "roof": zero hits.
- Indexed after the change (URL Inspection 3 to 7 days after release).
- Q2 in the 21 Dec after run (if released before) or the January sweep: does any engine name Flow State, and does it cite this URL?
- Search Console impressions for the four wordings after 28 days.
