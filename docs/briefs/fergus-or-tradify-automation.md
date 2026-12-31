---
title: Brief, Fergus or Tradify: what can you automate?
purpose: What the post must answer, what it feeds, and what Jordan supplies
read_when: drafting this post, or sending Jordan its questions
updated: 2026-12-31
audience: [Johan, Jordan, agents]
status: blocked, Jordan declined the post 2026-12-24
stability: changing
owner: Johan
supersedes: none
---

**Jordan declined this post on 24 December 2026** ([Slack](https://flowstatelab.slack.com/archives/C0CEPPXUK8U/p1798045434707549)): he hasn't used Tradify enough to compare them, and the separate Fergus AI and Tradify AI posts are already live. The post needs first-hand answers, so nobody should draft it unless someone else can give them.

Backlog row: 3 (score 45), conditional on similarity with row 1, triaged build 2026-11-30; moved to January (December is over D30's cap of four new pages)
Main searched question (exact words): fergus or tradify
Slug: fergus-or-tradify-automation        H1: Fergus or Tradify: what can you automate?
Money page: `/fergus-automation/`        Secondary: none
Why that money page: Linked from `/fergus-automation/`, `/guides/job-software-or-custom-ai/`, `/questions/` (backlog, 2026-11-26).
Linked from: `/blog/` (automatic); one inline link each from `/fergus-automation/`, `/blog/which-job-software-can-you-automate/`, `/blog/fergus-ai-whats-still-manual/` and `/blog/tradify-ai-whats-still-manual/` (anchor: Fergus or Tradify, what you can automate)
Demand evidence: string exists: autocomplete, 26 Nov (no volume)
Scores: D 3 G 3 F 5 = 45        Proof gate: pass (answers come from Jordan's own work; a Flow State claim from him goes under D48)
Gate likely to fail: 3, similarity (three live posts now cover parts of it, see Dedupe); 1, retrieval (unmeasured). Fit risk: the reader is choosing software, so stay on the automation angle
Publishing: a Monday Weekly release in January, first slot after Jordan's answers are in (5 Jan at the earliest; it counts against the cap of four new pages in the week it goes live, D80). Never in the same month as rows 5 or 6. Lives at `/blog/<slug>/` (D44), author Jordan (D46). Under D75 Jordan's own session builds it from his approved answers file and opens the PR into `staging`, following `docs/sops/blog-posts.md` steps 2 to 5.

## What changed since 30 November

- Target moved from 28 Dec to January: December already has five new pages (D66, D67, D73, D75, D76).
- Three live posts now cover parts of this question, so the similarity gate is harder:
  - `which-job-software-can-you-automate` (row 1, live 1 Dec, Jordan): Fergus has an open API with no instant alerts and no invoice writes; Tradify has no public API, no Zapier app and no MCP connector; Fergus bans log-in bots, Tradify's owner bans AI agents and scripts that pull data out.
  - `fergus-ai-whats-still-manual` and `tradify-ai-whats-still-manual` (live 7 Dec, Ivan): what each product's built-in AI does (Tradify's SmartRead and SmartWrite, on the Plus plan) and what the office still does.
- So this post must not restate the API table or the built-in AI. Its own ground is the choice: for an owner picking between the two today, what automation each leaves room for, what the switch costs, and when neither matters. It links to the three posts for the detail.
- Tradify's automation route is the browser, which can break (D25(j)), and its owner's terms are against AI agents pulling data out (row 1 post). The post says both plainly and never implies a Tradify build: Flow State has not published a Tradify client result (Tradify AI post).
- D63: never call Flow State a Fergus referral partner. If the post mentions partnerships at all, it carries the row 1 post's disclosure wording.

## Questions the page answers

- "fergus or tradify", "tradify vs fergus", "fergus vs tradify nz": main H2, the automation side of the choice
- "fergus vs tradify cost nz": FAQ item. Only the two companies' own published prices, each with a link and date, in `figures` with a `claims` line (D45). Never a Flow State price (D06)
- "switching from tradify to fergus" (new, from Jordan's Q5 answer if he has one): FAQ item
- "best fergus vs tradify reddit": dropped, a forum search
Dedupe: run the similarity check with product names removed against the three posts above and `/fergus-automation/`. Fail means more of Jordan's own choosing examples, not more product facts.

## Pages that rank now

See `docs/research/third-party-sources-2026-11.md` (Q6, Q8, S2). Reference only: nothing quoted or paraphrased.

## Proof

D25(h) Fergus API (no invoices or payments); D25(j) Tradify through the browser, which can break; D14 any job software; D48 (Jordan may state Flow State claims in his own post, each with a D-row); D45 (third-party prices with sources); D63 (no Fergus referral-partner wording). Facts already checked in the row 1 post may be linked rather than restated.

## Question pack

For Jordan, from his own work. No Flow State prices or results (D06); his own business data and third-party prices are allowed with a source (D45).

Q1. A tradie asks "Fergus or Tradify?" What do you ask them before you answer?
Q2. If they plan to automate their admin in the next year or two, does that change your answer? Why?
Q3. What's one thing you'd automate in Fergus that you couldn't in Tradify, and the other way round, if any?
Q4. What breaks when an automation runs through the browser instead of an API, and how would the owner notice?
Q5. Have you seen a business switch from one to the other? What did it cost them in time, and what did they lose?
Q6. On price: what should an owner count beyond the monthly fee? (Their published prices go in with a link; we add those.)
Q7. When would you say neither, or "stay on what you have"?
Q8. One real job, from your own business or one you've seen, that shows the difference.

## Message to Jordan (sent 2026-12-10)

Sent as written by Claude from Johan's Slack on his go in session ("send it"), Slack DM to Jordan, 2026-12-10: https://flowstatelab.slack.com/archives/D0CMGPRD6AY/p1796879018990709

> Hi Jordan, the Fergus or Tradify post (row 3 from the 30 Nov list) is now set for January, because December is full. Since then your job-software post and the Fergus AI and Tradify AI posts have gone live, so this one shouldn't repeat the API table or the built-in AI. Its angle is the choice itself: what each leaves room to automate, what switching costs, and when neither matters.
>
> Eight short questions, answer in your own words whenever suits before Christmas:
> 1. A tradie asks "Fergus or Tradify?" What do you ask them before you answer?
> 2. If they plan to automate their admin in the next year or two, does that change your answer? Why?
> 3. One thing you'd automate in Fergus that you couldn't in Tradify, and the other way round, if any?
> 4. What breaks when an automation runs through the browser instead of an API, and how would the owner notice?
> 5. Have you seen a business switch from one to the other? What did it cost them in time, and what did they lose?
> 6. On price, what should an owner count beyond the monthly fee? (We'll add their published prices with links.)
> 7. When would you say neither, or "stay on what you have"?
> 8. One real job, from your business or one you've seen, that shows the difference.
>
> Once you've answered, your session can build it from the answers file as with the last post (blog SOP steps 2 to 5). Thanks!

## How we'll check it worked

Similarity check passes before merge; indexed on Google and Bing (URL Inspection 3 to 7 days after release); Search Console impressions for the main question after 28 days; named in the next monthly sweep.
