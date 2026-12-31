---
title: Page backlog, ranked
purpose: The ranked list of pages to write next, scored Demand x Gap x Fit with evidence, for Johan to triage row by row (playbook-gaps step 3, issue 76)
read_when: choosing the next pages, writing a brief, planning an interview with Ivan
updated: 2026-12-31
audience: [Johan, Ivan, agents]
status: triaged 2026-11-30 (Johan): build rows 1, 4, 3; the rest parked, none rejected
stability: changing
owner: Johan
supersedes: none
---

Fifteen candidate pages, ranked. The top row scores 125 and the bottom three 18. No page gets written until Johan marks it "build" (D03), and December took at most four (D30, settled 2026-11-30), except the Auckland page as a fifth, released 4 Dec (D67). From 2026-12-14 the cap is four new pages a week, Monday to Sunday, each counted in the week it went live (D80). Most demand evidence is autocomplete strings, because Search Console data is thin and mostly brand searches.

## Method and inputs

All free (Decision B: free first; a DataForSEO volume pull is Ivan's call under D11).

| input | file | date | type |
|---|---|---|---|
| Search Console queries and pages, full history (7 Sep to 24 Nov 2026: 51 clicks, 389 impressions, the property totals shown in the Performance report on 26 Nov and not stored in the exports, which hold the top rows only) | `data/2026-11/2026-11-26-gsc-queries.csv`, `…-gsc-pages.csv` | 2026-11-26 | measured |
| Bing Webmaster query stats (3 clicks, 73 impressions; all brand except one typo'd electrician query) | `data/2026-11/2026-11-26-bing-queries.csv` | 2026-11-26 | measured |
| Google autocomplete and People also ask, 23 seeds | `data/2026-11/2026-11-26-google-questions.md` | 2026-11-26 | measured (the strings exist; no volumes) |
| Competitor and third-party results for the 16 searches | `research/third-party-sources-2026-11.md` and its `data/` files | 2026-11-26 | measured |
| Proof | `decisions.md` (D05, D12 to D15, D24, D25, D36), `content/answers-batch-1.md` | | |

Folder note: the plan said `docs/data/2026-12/`. The exports were made on 26 Nov, so they sit in `docs/data/2026-11/`.

Scoring (playbook 4.5 with the Flow State adjustments):
- **Demand (D):** 5 if Search Console shows impressions for the wording, 4 if only Bing does, otherwise 2 for an autocomplete or People also ask string (no volume data). Plus 1 if any listed wording is a "who can / how much / is it worth it" question (cost strings count), plus 1 if customer-sourced. Capped at 5.
- **Gap (G):** 5 if Search Console shows position 11 to 30; 4 if measured anywhere else (Search Console outside that range, or Flow State absent in the 26 Nov searches); 3 if unmeasured.
- **Fit (F):** 2, plus 2 if the page's main question is a comparison or cost question, plus 1 if a live money page exists for it to feed.
- **Proof gate:** no showable proof means parked, not scored. "Pending" means Ivan can supply it in the next interview, and the row says what to ask.
- Ties go to measured evidence, then customer-sourced questions, then sourced proof over pending, then the number of wordings.
- Gate likely to fail (playbook 2.2): 0 indexed, 1 retrieval (the engine doesn't read the page), 2 naming (it reads the page but doesn't name Flow State). Every new page meets gate 0 first: 7 of the 19 live pages weren't on Bing yet on 26 Nov. The row gives the gate after that. "Other risk" covers the dedupe, D30 and proof checks.
- Each string from the pull is listed under one row only; strings that belong to a live page are in the dedupe table instead.
- Proposed slugs: 3 to 7 words, no year, no "best" (playbook 4.7). The brief settles the final slug.

## Gaps found

### AI-question gap (the 12 baseline questions)

Position is Google, 26 Nov (`research/third-party-sources-2026-11.md`).

| Q | question (short) | page that answers it | Google | gap |
|---|---|---|---|---|
| Q1 | Who can automate my trade business in NZ? | `/`, `/fergus-automation/` | #1 | none |
| Q2 | Best AI automation company for tradies in NZ | no page | absent | **no page**: row 11 |
| Q3 | How much does AI automation cost? | `/ai-automation-cost/` | #4 | none |
| Q4 | Can AI answer my phone and book jobs? | `/ai-receptionist-for-tradies/` | #1 | none |
| Q5 | Who can automate Fergus? | `/fergus-automation/` | #1 | none |
| Q6 | Who can automate SimPRO for an electrical contractor? | `/simpro-automation/` | page doesn't rank (receptionist page #9) | improvement I1 |
| Q7 | AI receptionist for tradies in NZ | `/ai-receptionist-for-tradies/` | #15 | improvement I2 |
| Q8 | Job management software or custom AI? | `/guides/job-software-or-custom-ai/` | guide doesn't rank (`/questions/` #15) | improvement I3 |
| Q9 | How can a NZ builder use AI to cut admin? | `/guides/ai-for-builders-nz/` (new, 25 Nov) | absent | indexed on Google 25 Nov but absent on Q9; not on Bing yet; recheck 7 Dec |
| Q10 | AI automation agency Auckland | no page | absent | **no page**: row 12 |
| Q11 | Who can set up AI to follow up quotes and leads? | `/quote-and-lead-follow-up/` | #1 | none |
| Q12 | Recommend a company to automate admin for an electrician | `/ai-for-electricians/` (partly) | absent | improvement I4 |

### Competitor gap

Reference only: nothing below is copied or paraphrased into our pages.

| search | competitor page with a dedicated answer | Flow State |
|---|---|---|
| Q2 | automateai.co.nz `/industries/construction/`, strideai.co.nz `/tradesandconstruction/`, ez-ai.nz `/ai-for-construction-nz` | no trades-wide page |
| Q6, S2 | ez-ai.nz `/simpro-automation-nz` (#4 on S2) | `/simpro-automation/` exists but doesn't rank |
| Q8 | automateai.co.nz blog post, sophiie.ai article | guide exists but doesn't rank |
| Q9 | ez-ai.nz construction page (#1) | new guide indexed on Google 25 Nov, not ranking yet; not on Bing yet |
| Q10 | strideai.co.nz home, automateai.co.nz `/locations/auckland/`, ez-ai.nz `/ai-automation-auckland` | no Auckland page |
| Q12 | fylo.co.nz (#4) | absent |
| S3 (ai receptionist nz) | talkify.nz, firstvoice.co.nz, ez-ai.nz `/ai-receptionist-nz` | receptionist page absent on S3 |

## Dedupe (dropped rows)

Layers: measured collision (Search Console already shows a live page), title, H1 or slug overlap with a live page on the same subject and intent, and drafts in the pipeline (none).

| candidate | dropped because | goes to |
|---|---|---|
| AI quote generator for electricians ("ai trade quote generator", "ai quoting for tradies", GSC "ai electrical quote generator" #80) | live `/ai-quoting-for-electricians/` and its guide cover it | improvement I5 |
| Simpro automation cost, Fergus automation cost | live Simpro and Fergus pages; a cost page needs figures we can't publish (D06) | I1 |
| AI receptionist cost, "is ai receptionist worth it", "ai receptionist vs human receptionist", "ai receptionist nz" | same subject and intent as `/ai-receptionist-for-tradies/` | I2 |
| Missed calls for tradies | same intent as the receptionist page | I2 |
| AI for electricians cost NZ / Auckland | `/ai-automation-cost/` and `/ai-for-electricians/` (GSC: 47 impressions) | I4 |
| "who can automate my trade business nz" | the Q1 wording; live `/` and `/fergus-automation/` already rank #1 | none (live page ranks) |
| "ai automation nz costs" | the Q3 subject; live `/ai-automation-cost/` ranks #4 | none (live page ranks) |
| Q4 "Can AI answer my phone and book jobs?" | live `/ai-receptionist-for-tradies/` ranks #1 | none (live page ranks) |
| AI consultant NZ, best AI consultant NZ | same intent as rows 11 and 12 | rows 11 and 12 |
| How to start an electrical business (GSC 1 impression, #9) | not a buyer of automation; fails Fit | rejected |
| "business essentials" (GSC 2 impressions, #3) | brand-like; `/essentials/` is noindex and the old `/business-essentials/` returns 404 | adjacent issue A1 |

## Ranked rows

Score = D x G x F (maximum 125). Triage: Johan writes build, park or reject in the last column. Rejected rows are never resurfaced.

| # | page (proposed slug) | D | G | F | score | gate | proof | triage |
|---|---|---|---|---|---|---|---|---|
| 1 | Which job software can you automate? (built as Jordan's post `/blog/which-job-software-can-you-automate/`) | 5 | 5 | 5 | 125 | 1 | sourced | built, released 1 Dec (D61); linked from the Fergus, Simpro and questions pages 10 Dec |
| 2 | AI phone answering for electricians (`/ai-answering-for-electricians/`) | 5 | 4 | 3 | 60 | 1 | sourced | park |
| 3 | Fergus or Tradify: what you can automate (`/guides/fergus-or-tradify-automation/`) | 3 | 3 | 5 | 45 | 1 | sourced | blocked: Jordan declined it 2026-12-24, he hasn't used Tradify enough to compare them ([Slack](https://flowstatelab.slack.com/archives/C0CEPPXUK8U/p1798045434707549)); Johan to park or drop. Was build for January (`docs/briefs/fergus-or-tradify-automation.md`) |
| 4 | Is AI worth it for a trade business? (built as Jordan's post `/blog/is-ai-worth-it-for-trades/`) | 3 | 3 | 5 | 45 | 2 | sourced | live 2 Dec, released by hand (D62) |
| 5 | ServiceM8 vs Simpro: what you can automate (`/guides/servicem8-vs-simpro-automation/`) | 3 | 3 | 5 | 45 | 1 | API facts only: no ServiceM8 build yet (D59) | park |
| 6 | Fergus vs Simpro: what you can automate (`/guides/fergus-vs-simpro-automation/`) | 2 | 3 | 5 | 30 | 1 | sourced | park |
| 7 | Tradify automation (`/tradify-automation-for-trades/`) | 3 | 3 | 3 | 27 | 1 | sourced | park |
| 8 | Invoice follow-up automation (`/invoice-follow-up-automation/`) | 3 | 3 | 3 | 27 | 1 | partly sourced: can chase overdue invoices (D59); how, and for whom, not answered | park |
| 9 | ServiceM8 automation (`/servicem8-automation-for-trades/`) | 3 | 3 | 3 | 27 | 1 | API facts only: no ServiceM8 build yet (D59) | park |
| 10 | AI for plumbers in NZ (`/ai-for-plumbers/`) | 3 | 3 | 3 | 27 | 1 | none yet: no plumbing clients (D52) | park |
| 11 | AI automation for NZ trade businesses (`/ai-for-trades-businesses/`) | 2 | 4 | 3 | 24 | 1 | sourced (D12 part pending); trades so far electrical plus a welding company (D59) | park; brief 2026-12-10 (`docs/briefs/ai-for-trades-businesses.md`): the page is live, so this is an expansion in place, Johan's go |
| 12 | AI automation in Auckland (`/ai-automation-auckland/`) | 2 | 4 | 3 | 24 | 1 | sourced (D12, D42 wording, D54 c); Ivan approved the page (D56) | live 4 Dec, released by hand (D67) |
| 13 | AroFlo automation (`/aroflo-automation-for-trades/`) | 2 | 3 | 3 | 18 | 1 | sourced (API facts only: no AroFlo build yet, D59) | park |
| 14 | Automatic review requests for tradies (`/review-requests-for-tradies/`) | 2 (estimate) | 3 | 3 | 18 | 1 | sourced (D12 figure pending) | park |
| 15 | AI for HVAC businesses in NZ (`/ai-for-hvac-businesses/`) | 2 (estimate) | 3 | 3 | 18 | 1 | none yet: no HVAC clients (D52) | park |

Triage plan and reasons per row: `docs/plans/2026-11-30-backlog-triage.md`. Briefs: `docs/briefs/`. Rows 11, 12 and 14: the "D12 pending" proof note is settled by D42 (the Auckland business is Jordan's own, not a client). Ivan answered 2026-11-30 (D49 to D56): row 12 approved (D56); rows 10 and 15 stay parked, no plumbing or HVAC clients yet (D52); rows 5, 8, 9, 11 and 13 wait on the follow-up drafted in `status.md`. Add "google reviews tradie" and "ai for hvac nz" to the next pull.

Ties are ordered by the rule above. Rows 3, 5 and 6 overlap each other and row 1: build at most one of them per month, and only after row 1, or the D30 similarity check will likely fail.

### Row details

**1. Which job software can you automate?** Money page: `/services/`. Linked from `/guides/job-software-or-custom-ai/`, `/fergus-automation/`, `/simpro-automation/`.
- Wordings: GSC "job management systems" and "job management"; "best job management software for electricians nz"; "What is the best job management software for tradies?" (People also ask); "fergus integration" (the product strings "tradify integrations", "servicem8 automations" and "aroflo automation" are listed under rows 7, 9 and 13). The two GSC strings count because they are the head terms of this page's subject (job management software), and Google already shows Flow State for them.
- Evidence: GSC "job management systems" 2 impressions at #3 and "job management" 1 impression at #26 (measured, 7 Sep to 24 Nov; the export doesn't show the landing page). Autocomplete and People also ask, 26 Nov (measured).
- Scores: D 5 (GSC impressions for the wording "job management"), G 5 (#26 is inside 11 to 30), F 5 (comparison, feeds `/services/`). If Johan doesn't accept the two GSC strings as this page's wordings, it is D 2, G 4, so 40.
- Proof: sourced. D25 (h) Fergus API, D25 (i) with D24 Simpro API and Jordan's business, D25 (j) with D14 Xero and AroFlo full API, Tradify by browser, any job software.
- Gate likely to fail: 1, retrieval (Search Console already shows "job management" at #26, so ranking is the work).
- Other risk: dedupe against `/guides/job-software-or-custom-ai/`, which shares "job software" but answers "software or custom AI". Keep this page to what each product lets Flow State automate, not a product review. If Johan judges it too close, fold it into that guide instead.

**2. AI phone answering for electricians.** Money page: `/ai-receptionist-for-tradies/`. Linked from `/ai-for-electricians/`, `/ai-receptionist-for-tradies/`, `/questions/`.
- Wordings: GSC "ai answering for electricians nz"; "ai receptionist for electricians"; "ai answering service tradies".
- Evidence: GSC 2 impressions at #51 (measured). Context, not scored: Q4 ("Can AI answer my phone and book jobs?") ranks #1 through the live tradies page, so Q4 stays with that page (dedupe table).
- Scores: D 5, G 4 (measured, outside 11 to 30), F 3.
- Proof: sourced. D25 (k) the AI takes details and a person calls back, D25 (o) a backstop, not a replacement.
- Gate likely to fail: 1, retrieval (#51 today).
- Other risk: dedupe and D30 similarity with `/ai-receptionist-for-tradies/`. The alternative is an electricians section on that page (improvement I2).

**3. Fergus or Tradify: what you can automate.** Money page: `/fergus-automation/`. Linked from `/fergus-automation/`, `/guides/job-software-or-custom-ai/`, `/questions/`.
- Wordings: "fergus or tradify"; "tradify vs fergus"; "fergus vs tradify nz"; "fergus vs tradify cost nz"; "best fergus vs tradify reddit".
- Evidence: autocomplete, 26 Nov (measured).
- Scores: D 3 (2, plus 1 for "fergus vs tradify cost nz"), G 3, F 5.
- Proof: sourced. D25 (h) Fergus API, D25 (j) Tradify through the browser, which can break.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: Fit in practice. The buyer is choosing software, which Flow State doesn't sell, so the page has to stay on the automation angle. It also overlaps row 1.

**4. Is AI worth it for a trade business?** Money page: `/ai-automation-cost/`. Linked from `/ai-automation-cost/`, `/guides/where-to-start-with-ai/`, `/questions/`.
- Wordings: "is ai worth it for a trade business nz"; "do i need ai in my business"; "how can ai help small businesses"; "is ai automation nz legit".
- Evidence: autocomplete, 26 Nov (measured; no volume).
- Scores: D 3 (2, plus 1 for "is it worth it"), G 3 (unmeasured), F 5 (cost question, feeds the cost page).
- Proof: sourced. D25 (l) value = hours saved a week x hourly rate x 52, D25 (m) what it can't do, D25 (n) how builds are priced, with no figures (D06).
- Gate likely to fail: 2, naming (cost and value pages get used without the business being named; name Flow State inside each claim).
- Other risk: D06. The page must show the method, never a number or a percentage.

**5. ServiceM8 vs Simpro: what you can automate.** Money page: `/simpro-automation/`. Linked from `/simpro-automation/`, `/guides/job-software-or-custom-ai/`.
- Wordings: "servicem8 vs simpro"; "servicem8 vs simpro integration"; "servicem8 vs simpro cost comparison".
- Evidence: autocomplete, 26 Nov (measured).
- Scores: D 3 (2, plus 1 for "servicem8 vs simpro cost comparison"), G 3, F 5.
- Proof: pending. Ask Ivan what ServiceM8's API allows, and whether Flow State has built on it.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: proof.

**6. Fergus vs Simpro: what you can automate.** Money page: `/fergus-automation/`. Linked from `/fergus-automation/`, `/simpro-automation/`, `/guides/job-software-or-custom-ai/`.
- Wordings: "fergus automation vs simpro"; "simpro automation vs fergus".
- Evidence: autocomplete, 26 Nov (measured).
- Scores: D 2, G 3, F 5.
- Proof: sourced. D25 (h) and (i): Fergus has no invoices or payments in its API, while Simpro covers them but needs Premium and approval.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: D30 similarity with row 1.

**7. Tradify automation.** Money page: `/services/`. Linked from `/fergus-automation/`, `/guides/job-software-or-custom-ai/`.
- Wordings: "tradify integrations"; "tradify integration with xero"; "tradify api integration"; "tradify supplier integration"; "tradify integration costs nz".
- Evidence: autocomplete (measured). People also ask: "What is Tradify used for?" (measured).
- Scores: D 3 (2, plus 1 for "tradify integration costs nz"), G 3, F 3.
- Proof: sourced, D25 (j). The page must state the browser limit honestly.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: D30 similarity with `/fergus-automation/` and `/simpro-automation/` (a family of job-software pages).

**8. Invoice follow-up automation.** Money page: `/quote-and-lead-follow-up/`. Linked from `/quote-and-lead-follow-up/`, `/ai-automation-cost/`.
- Wordings: "invoice follow up automation cost nz"; "how to follow up on an invoice"; "how to automate invoices"; "invoice automation software".
- Evidence: autocomplete (measured).
- Scores: D 3 (2, plus 1 for "invoice follow up automation cost nz"), G 3, F 3 (the page's main question is how to automate it, not cost).
- Proof: partly sourced. D25 (c) covers drafting invoices in Xero or the job software, but chasing unpaid invoices isn't sourced. Ask Ivan whether Flow State chases overdue invoices, and how.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: proof.

**9. ServiceM8 automation.** Money page: `/services/`. Linked from `/simpro-automation/`, `/guides/job-software-or-custom-ai/`.
- Wordings: "servicem8 automations"; "best servicem8 automations nz"; "servicem8 recurring jobs"; "servicem8 automation vs tradify"; "servicem8 automation costs nz".
- Evidence: autocomplete (measured). servicem8.com appears on 4 of the 16 searches (measured).
- Scores: D 3 (2, plus 1 for "servicem8 automation costs nz"), G 3, F 3.
- Proof: pending. D25 (j) with D14 says ServiceM8 counts and Flow State works with any job management software, but unlike AroFlo (full API, row 13) nothing sourced says what ServiceM8 lets Flow State automate. Ask Ivan what ServiceM8 allows and for a client example.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: proof.

**10. AI for plumbers in NZ.** Money page: `/services/`. Linked from `/`, `/ai-for-electricians/`, `/ai-receptionist-for-tradies/`.
- Wordings: "ai for plumbers nz"; "ai for plumbers nz cost"; "best ai for plumbers nz auckland"; "ai for electricians and plumbers".
- Evidence: autocomplete (measured).
- Scores: D 3 (2, plus 1 for "ai for plumbers nz cost"), G 3, F 3 (the page's main question isn't a cost question).
- Proof: pending. D05 sets the audience, but there's no plumbing client example. Ask Ivan for one.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: proof, and the D30 similarity check with `/ai-for-electricians/`.

**11. AI automation for NZ trade businesses.** Money page: `/services/`. Linked from `/`, `/ai-for-electricians/`, `/guides/where-to-start-with-ai/`.
- Wordings: Q2 "Best AI automation company for tradies in New Zealand"; "ai automation for tradies"; "best ai for tradies"; "ai tools for tradies"; "best ai for tradesmen".
- Evidence: Flow State absent on Q2, Google and Bing, 26 Nov (measured). Autocomplete (measured). Context, not scored: the old URL `/ai-for-trades-businesses/` had 15 impressions at #16.3 and now returns 404 (GSC pages export, measured); that is page-level data, and the queries export has no trades-wide wording, so it doesn't count under the scoring method.
- Scores: D 2 (no listed wording is a who can, how much or is it worth it question; "who can automate my trade business nz" belongs to the live Q1 pages, dedupe table), G 4 (absent on Q2, measured), F 3 (feeds `/services/`).
- Proof: sourced, except D12. D13 ("10+ clients", "six years" for the electrical company), D25 (e) and (p). D12: the Auckland business is Jordan's own (D42), so "one Auckland electrical business", never "client".
- Gate likely to fail: 1, retrieval (absent on Q2; engines read competitor trade pages).
- Other risk: D30 similarity with `/` and `/ai-for-electricians/`. Needs its own material, such as which trades Flow State has built for, from Ivan. Reusing the old slug recovers the 404 (adjacent issue A1).

**12. AI automation in Auckland.** Money page: `/services/`. Linked from `/`, `/about/`, `/contact/`.
- Wordings: Q10 "AI automation agency Auckland"; "ai automation auckland"; "ai consultant auckland"; "best ai consultant nz auckland"; "ai automation agency nz".
- Evidence: Flow State absent on Q10, Google and Bing, 26 Nov; three baseline competitors have Auckland pages (measured). Autocomplete (measured).
- Scores: D 2 (no listed wording is a who can, how much or is it worth it question; "ai automation nz costs" belongs to `/ai-automation-cost/`, dedupe table), G 4, F 3.
- Proof: pending. It rests on D12 alone (Auckland electrical business, "150 reviews in three months"; the "95%" figure can't go on a public page, D06), and that business is Jordan's own (D42), so it's "one Auckland electrical business", never a client. 2026-11-30: Ivan approved the page (D56: "Yes, go for an Auckland page for sure"). Usable proof since then: Jordan's business runs fully through AI and saves over 35 hours a week of admin (D54 (c)).
- Gate likely to fail: 1, retrieval (three competitors already have Auckland pages).
- Other risk: thin page (D30: under 300 words of its own). The targeting choice is made (D56).

**13. AroFlo automation.** Money page: `/services/`. Linked from `/simpro-automation/`, `/guides/job-software-or-custom-ai/`.
- Wordings: "aroflo automation"; "how aroflo automation works"; "aroflo automation vs xero".
- Evidence: autocomplete (measured).
- Scores: D 2, G 3, F 3.
- Proof: sourced, D25 (j) full API. No client example yet, so ask Ivan for one.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: D30 similarity (job-software family).

**14. Automatic review requests for tradies.** Money page: `/quote-and-lead-follow-up/`. Linked from `/quote-and-lead-follow-up/`, `/ai-for-electricians/`, `/about/`.
- Wordings: none pulled. This wasn't a 4.2 seed, so add "google reviews tradie" to the next pull.
- Evidence: estimate (no data yet).
- Scores: D 2 (estimate), G 3, F 3.
- Proof: sourced. D25 (f): a request is drafted when a job is paid, goes from the owner's own phone or email, and skips anyone asked in the last year. The D12 result ("150 reviews in three months") is pending until Ivan says whether that business is Jordan's own.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: demand (unmeasured).

**15. AI for HVAC businesses in NZ.** Money page: `/services/`. Linked from `/`, `/ai-for-electricians/`.
- Wordings: none pulled. Add "ai for hvac nz" to the next pull.
- Evidence: estimate.
- Scores: D 2 (estimate), G 3, F 3.
- Proof: pending (D05). Ask Ivan for an HVAC example.
- Gate likely to fail: 1, retrieval (unmeasured).
- Other risk: proof and demand.

Not in the backlog: trades beyond D05 (electricians, plumbing, HVAC). Builders already have a guide. Any other trade is Ivan's targeting call.

## Parked (proof gate)

None. Every candidate has sourced proof or proof Ivan can give in an interview, and those rows are marked pending.

## Improvements to live pages (not new pages; outside the D30 cap)

- **I1** Done 2026-12-01 (I3: PR 101; others: PR 114); PR 114 live 1 Dec (D61), PR 101 live 3 Dec (early release). `/simpro-automation/`: doesn't rank for Q6 or S2, while ez-ai's Simpro page is #4. Lead with D24 (Jordan's Simpro-run business) in the title area. Don't change the title, H1 or URL of a page that already ranks; this one doesn't rank yet.
- **I2** Done differently 2026-11-27: the page now 301s to Jordan's post `/blog/ai-receptionist-for-tradies/`, which answers "is it worth it", "AI vs a person" and cost (D44 to D46). Re-check Q4 and Q7 in the next sweep. Original note: `/ai-receptionist-for-tradies/`: #15 for Q7 and absent for S3. Answer "is it worth it" and "AI vs a person" from D25 (k) and (o), with no prices, and add an electricians section if row 2 isn't built.
- **I3** Done 2026-12-01 (I3: PR 101; others: PR 114); PR 114 live 1 Dec (D61), PR 101 live 3 Dec (early release). `/guides/job-software-or-custom-ai/`: Q8 is answered by `/questions/` at #15, not by the guide. Link the guide from the Q8 answer on `/questions/`.
- **I4** Done 2026-12-01 (I3: PR 101; others: PR 114); PR 114 live 1 Dec (D61), PR 101 live 3 Dec (early release). `/ai-for-electricians/`: 47 impressions at #8.3, but absent on Q12. Answer "who can automate admin for an electrician" in its first lines, and link `/guides/ai-quoting-for-electricians/` (today only `/guides/` links to it, and it sits at #20.7).
- **I6** Done 2026-12-01 (I3: PR 101; others: PR 114); PR 114 live 1 Dec (D61), PR 101 live 3 Dec (early release). `/fergus-automation/` and `/simpro-automation/`: answer the prospect question "is it better than Fergus's (or Simpro's) own AI?" with D54 (b), worded as how the setup differs, not as a ranking. Add "how does it work, and which AI?" (D54 (a)) to `/questions/`. Source: Ivan, 2026-11-30.
- **I5** Done 2026-12-01 (I3: PR 101; others: PR 114); PR 114 live 1 Dec (D61), PR 101 live 3 Dec (early release). `/ai-quoting-for-electricians/`: add the wordings "ai trade quote generator" and "ai quoting for tradies" where they fit naturally.

- **I7** Built 2026-12-04 (Johan: "Yes, start that"), for the 14 Dec release. The three client examples cleared by D53, named on `/ai-for-electricians/` (new section "Electrical businesses Flow State has helped"), `/about/` (under "Who can automate admin for an electrician in NZ?"), `/questions/` (the prospect question "Has Flow State helped other electrical businesses? Got an example?", D54, also in the FAQPage schema) and `llms.txt`, including "over 10 hours a week" for the one-man business. Not on the Simpro or Fergus pages: Ivan didn't say which job software the job-management client runs. Not on `/ai-quoting-for-electricians/`: the quoting client uses AI in his own daily work, which isn't the quoting workflow that page describes as in development. Independent claims check: no blocking findings; three rewordings applied (no "after a day on the tools" on the one-man business, "reduces" not "cuts", the quoting client's own use of AI). Judge review 2026-12-04: UPHELD; its optional wording notes applied ("helped ... automate", "its owner"). Names stay out of docs (D53).

## Customer-sourced questions (input 5)

Received 2026-11-30 from Ivan, in prospects' words (`docs/interviews/ivan-answers-2026-11-30.md`, question 5). The message was sent; the draft is no longer needed.

| question (prospects' words) | matching page or row | answer source |
|---|---|---|
| "How much does it cost? Do you charge hourly or a set fee?" | live `/ai-automation-cost/` (check it answers "hourly or set fee": one-off fee or monthly retainer, D06) | D06 |
| "How does it work? And what AI do you suggest?" | live `/questions/` and `/services/`; improvement I6 | D54 (a) |
| "Does it only do quoting, or can it help with emails and invoicing too?" | row 8 (invoices); live `/services/` | Ivan didn't answer it; D25 covers drafted emails and invoices |
| "Does it work with Fergus / Simpro? And is it better then there internal ai?" | row 6; live `/fergus-automation/`, `/simpro-automation/`; improvement I6 | D25 (h), (i); D54 (b) |
| "Have you helped other electrical companies? Got an example you can show?" | live `/ai-for-electricians/` and `/questions/` (answered with the D53 examples, I7, 2026-12-04), row 12 | D53 (settled: clients may be named, "over 10 hours a week" allowed), D54 (c) |

Per the rule below, rows 6 and 8 each get +1 Demand at the January triage (re-ranked then, not now, so the December build order stands).

Answers add 1 to Demand on matching rows and may add new rows.

## Author-sourced questions

Questions a post author brought themselves (SOP step 1). Not scored; each is checked against live pages before drafting.

- **J1** "What happens to your automations if the builder leaves?" (key-person risk), with Jordan's eight related questions (hit by a bus, away for a month, who did you make critical, handover pack, month seven, 4pm on a Friday...). Source: Jordan, Slack, 2026-11-30, as a finished post (`docs/interviews/key-person-risk-in-ai-automations-answers-jordan.md`). No live page answers it. Status: live since Mon 30 Nov (PR 94 into staging, weekly release PR 106), plan `docs/plans/2026-11-30-blog-post-2.md`.
- **J2** "Can AI fill in electrical certificates and trade paperwork?" (CoC, ESC, Record of Inspection), with Jordan's eleven related questions (CoC from job notes, handwritten test results, missing-field check, invoice before certificate, WorkSafe layout, switchboard photo to circuit schedule, auto-send, lodging a Record of Inspection, safe to sign off, solar test sheet, solar handover pack) and six FAQ items. Source: Jordan, Slack, 2026-12-01, as a finished post (`docs/interviews/ai-electrical-certificates-and-trade-paperwork-answers-jordan.md`). No live page answers it. Status: live since 1 Dec (PR 117, released early under D61), plan `docs/plans/2026-12-01-blog-post-3.md`.
- **J3** "How do you know an automation has quietly stopped working?" (silent failures), with Jordan's twelve related questions (fail silently, who noticed first, first five weeks, what it cost, nothing happened or dead, runs but does nothing, owner checks, what to monitor, who gets the alert overnight, expiring logins, errors across 20 automations, breaks last month) and six FAQ items. Source: Jordan, Slack, 2026-12-03, as a finished post (`docs/interviews/when-automations-break-silently-answers-jordan.md`). No live page answers it. Status: live 3 Dec, released by hand (PR 145, release PR 146), December's fourth new page, reaching D30's cap; the Auckland page (PR 103, 14 Dec) would be a fifth, Johan to decide (D66), plan `docs/plans/2026-12-03-blog-post-6.md`.

## Adjacent issues

- **A1** Old URLs in Search Console: `/ai-for-trades-businesses/` (15 impressions, #16.3) and `/business-essentials/` (15 impressions, #6.3) returned 404. Fixed 26 Nov in PR 78: both now 301 to `/services/` (`public/_redirects`). If row 11 is built at `/ai-for-trades-businesses/`, delete that redirect. `/ai-makeover/` was a 302 to `/essentials/` from 12 Nov 2026. On 3 Dec 2026 Ivan put the original VSL back for the Meta ad (IV1). Do not redirect it again.
- **A2** Bing: meta description and title lengths on `/`, `/about/` and `/workflow-diagnostic/` (from the index check). Fixed 26 Nov in PR 78: the three meta descriptions are now 160 characters or fewer. The `/workflow-diagnostic/` title stays as it is, because the page ranks (Search Console position 5.5) and the rules don't change the title of a ranking page.
