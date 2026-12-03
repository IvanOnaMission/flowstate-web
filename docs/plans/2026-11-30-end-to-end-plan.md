---
title: End-to-end plan, SEO and AI visibility (Dec 2026 to Jan 2027)
purpose: What is done against the goal, and the dated path for everything left, by owner
read_when: planning the week, deciding what to do next, resuming after a break
updated: 2026-12-02
audience: [Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

**Goal:** search engines and AI assistants name Flow State when NZ tradies ask about automation.

**Measure:** the 21 Dec "after" run must show Flow State named in at least 30 of 360 checks, on at least 3 of 6 engines (D17, D20). The baseline was 0 of 360.

## How much is done (2026-11-30)

| workstream | done | left | roughly |
|---|---|---|---|
| Measurement | Baseline 360 of 360. Search Console and Bing set up. Index check. Contact form "how did you hear" field. | The 7 Dec `site:` counts. URL Inspection checks. The 21 Dec run (with D37 sources). The first read of the form answers on 21 Dec. | 60% |
| Site foundations | Name in every claim, opening sentences, schema, llms.txt, robots, FAQ hub, six answer pages, 301s, the rename to "Flow State" (D43). | Rule 4: from 7 Dec, check H2s against Search Console queries. An audit after each release. Bing: Request indexing pressed 30 Nov; check on 7 Dec. Cost page title too long in Bing. | 85% |
| New pages (blog) | Pipeline, SOP, `/seo-draft`, build checks. Post 1 live, post 2 in staging for 7 Dec. Backlog triaged, 3 briefs. | Jordan's answers for rows 1, 4, 3. Publish 14, 21 and 28 Dec. Indexing for each. | 35% (2 of December's 4 under way, none indexed) |
| Google profile | Renamed, categories, description (now "Flow State", 30 Nov), services, UTM link, one review reply. The two held reviews stay (D49). | Service 5 text. Photos. Review-request link. Weekly posts (gbp-01 waiting for a photo). | 55% |
| LinkedIn | Renamed, li-01, li-02 and li-03 posted. | li-04, then one a week. | 50% |
| Third-party sources | Pass A map, 5 targets ranked. T17 Fergus and Simpro partner applications sent. | Pick 3 to 5 targets and act on them. Wait for the T17 replies, then sign and send the listing text (with the two cuts). Pass B on 21 Dec. | 30% |
| Decisions waiting on Ivan | Batch 1 (D38 to D42). The six questions of 30 Nov, answered the same day (D48 to D56). | Client examples (D53: names and the hours figure), and the unanswered backlog facts (invoices, ServiceM8, trades, AroFlo). Follow-up sent 2026-11-30, answers pending. | 85% |
| Tooling | `flowstate-seo` agent, `/seo-interview`. | Dry run, then close issue 77. | 80% |

**Overall:** the foundations are mostly built. What's left is mainly waiting (indexing, replies) and steady output (pages, profile activity, third-party listings).

**The main risk to D17:** pages published on 14 to 28 Dec will hardly be indexed, let alone picked up by AI engines, by 21 Dec. So the 21 Dec result mostly reflects what was live by about 7 Dec.

## Plan by week

Dated steps from 1 Dec on have one-time scheduled tasks in the Claude desktop app (Scheduled in the sidebar). Each runs while the app is open, or on its next launch.

Owner **J** = Johan, **A** = agent in a session with Johan, **Iv** = Ivan, **Jo** = Jordan.

### Independent mode (Johan, 2026-11-30)

Johan in session 2026-11-30: "I want to do as much as possible and be as independent as possible. I only want to contact Ivan or Jordan for absolutely necessary things." This overrides the steps below where they differ.

- **Contact rule.** No chasers or new questions to Ivan or Jordan. The follow-up already sent to Ivan stays open; if he never answers, the fallback in "Blocked or not ours" applies. Jordan's three build rows stay with him, but nothing waits on him (next point). The photographer question is dropped (Ivan's spend, already asked by Jordan).
- **December's four pages:** post 2 (7 Dec), the Auckland page (D56, 14 Dec, written by A from D42, D54 and D25 with no new input), row 1 (14 Dec if Jordan's answers arrive by Wed 9 Dec), row 4 (21 Dec). If Jordan hasn't sent row 1 by 9 Dec, A writes it as a Flow State guide under `/guides/` from the sourced Fergus, Simpro, AroFlo, Tradify and Xero facts (D25(h) to (j), D24, D54(b)), and his answers, when they come, go to a later post. Row 3 (Fergus or Tradify) moves to January.
  Update 2026-12-02: row 4 went to release on 2 Dec instead (D62); the 21 Dec release carries no new page unless one is added.
- **Site lines Ivan already cleared** go out in the 7 Dec release: the weekly live session (D55), the "don't train on your data by default" line (D51 wording), and the prospect-answer claims (D54).
- **Contact form leads into the CRM:** add `contact` to the forwarded forms in `netlify/functions/submission-created.mjs` (Johan's call, site tooling).
- **Docs:** `docs/brief.md` and `docs/mvp-plan.md` written from this plan, the status doc and Jordan's playbook, instead of waiting for his T-plan. D30 settled by Johan. The clips decision renumbered D57 (D49 is the held reviews).
- **Release:** the 30 Nov scheduled weekly release did not run (no workflow runs listed on 2026-11-30 at 12:55 NZDT). Fix it before 7 Dec, or run it by hand.
- **What still needs Johan's hands:** sending or posting anything (Google, LinkedIn, pitches, partner replies), logins and sign-ups (Fergus Partner Portal, Claude Team invite), photo uploads on Google, listening to the talk 02 dips, and Ivan's 27 Nov email text for D57.

### This week: Mon 30 Nov to Sun 6 Dec

1. **Done 2026-11-30: send Jordan the build rows.** Sent in #mktg-seo.
   - What: the draft in `docs/plans/2026-11-30-backlog-triage.md`, section 3.
   - Done when: it's sent and recorded in `status.md` (A).
   - Why now: it's the critical path for 14 Dec. Jordan's answers are needed by about Wed 9 Dec.
2. **Done 2026-11-30: send Ivan the message.** Sent as a DM, answered the same day, recorded as D48 to D56 (`docs/interviews/ivan-answers-2026-11-30.md`).
   - What: the draft in `docs/status.md`.
   - Done when: it's sent. As answers arrive, A records them: D48 is settled after a judge review, and new pages or lines open up.
3. **Done 2026-11-30: Bing Request indexing for the 7 "Discovered, not crawled" URLs.** Five requested, two already indexed (see the sweep file).
   - What: the list is in `docs/sweeps/2026-11-index-check.md`, Actions.
   - Why it matters: Bing feeds ChatGPT search and Copilot. It's the cheapest lever before 21 Dec.
   - Done when: A notes it in the sweep file.
4. **Done 2026-12-03: Google profile fixes. One change a day, spot-checked the next day (D31).** Scheduled tasks reminded Johan on 1, 2 and 3 Dec. gbp-01 edited and gbp-02 posted 2 Dec; day 4 reminder given 3 Dec, the logo, cover and team photo upload is Johan's (status, 3 Dec).
   - Day 1 (done 2026-11-30, pending Google review): replace the two "Flowstate" in the description.
   - Day 2: paste the new service 5 text from the profile copy doc.
   - Day 3: add the photo to gbp-01 and post it.
   - Day 4: add the logo, cover and team photos.
5. **Done 2026-11-30: LinkedIn li-03.** Posted, linking to `/ai-quoting-for-electricians/`.
   - What: from `docs/content/profile-copy-google-linkedin.md`.
   - It can point to post 1, and from 7 Dec to post 2.
6. **Drafted 2026-11-30: third-party targets.** Recommended agencies.nz, Fergus, Levy Street (agencies page only) and TradeFlow; texts in `docs/listings/third-party-pitches-2026-11.md`. Johan submits or sends each one.
   - What: from `docs/research/third-party-sources-2026-11.md`, "Do next".
   - Then A drafts each submission or pitch. J sends them (no agent sends).
7. **Checked 2026-11-30: T17 replies.** Fergus accepted (Bronze referral tier, 26 Nov); the Marketplace listing question is drafted. No Simpro reply. Both cuts were already handled (D39, "almost fully built").
   - What: check PartnerStack and Simpro.
   - Before any listing text goes out, A takes out "95% built" and "runs on your own accounts".
- **7a. Done 2026-11-30: send Ivan the follow-up** (text in `status.md`): client names, the hours figure, the unanswered backlog facts.
- **7b. A, then J: put the weekly live session on the site (D55).** `/live/` already exists (Tuesday 10am, noindex ad page). Proposed: a short section on `/services/` and the FAQ hub linking to `/live/`, in one PR into staging; Johan decides whether `/live/` itself becomes indexable.
8. **J + A (optional, 20 minutes): `/seo-interview` dry run.**
   - Then delete its two test files and close issue 77.

### Mon 7 Dec: release day, post 2 goes live

9. **A with J (post 2, SOP step 7):**
   - fetch the page plain and with `?v=`;
   - resubmit the sitemap in Google and Bing;
   - press Request indexing in Google;
   - run IndexNow.
10. **A with J: index checks.**
    - URL Inspection for post 1.
    - `site:` counts on Google and Bing.
    - Recorded in `docs/sweeps/` and `status.md`.
11. **A: rule 4 check.**
    - Search Console queries against the H2s on the answer pages.
    - Where real queries differ, propose H2 changes only, in one PR into staging.
12. **A: post 1 electricians check.**
    - Search "ai answering for electricians nz".
    - If post 1 doesn't rank, propose an electricians section (triage plan, row 2).

### Week of 7 Dec

13. **A: when Jordan's row 1 answers arrive.**
    - Save them as sent.
    - Run `/seo-draft`, `check:posts`, then a fresh-agent claims check (cut only contradictions, D48).
    - Open a PR into staging. J checks the preview and merges by Sun 13 Dec.
14. **A, 10 to 14 Dec: URL Inspection for post 2.**
    - If it's still not indexed, J presses Request indexing again.
    - Recorded in `docs/sweeps/`.
15. **J: weekly activity.**
    - One Google post and one LinkedIn post.
    - Review replies as reviews arrive.
16. **J: send the review-request link (audit item 13) to finished clients.**
    - Gives the Google profile a steady flow of reviews.
    - Ivan picks the clients.

### Mon 14 Dec: release, row 1 (job software)

17. **A with J:** the same steps as item 9 for row 1.
18. **A:** draft row 4 when Jordan's answers arrive, merge by Sun 20 Dec.

### Mon 21 Dec: release (row 4) and the "after" run

19. **A with J: the "after" run.**
    - Repeat `docs/baseline/protocol.md` exactly: same questions, engines, modes and 360 checks.
    - Also record each engine's source URLs (D37, if settled by then).
    - Score it against D17. Save the raw results in `docs/baseline/`.
20. **A: Pass B of the third-party map.**
    - Built from the D37 sources. Re-rank the targets.
21. **J: first read of the contact form answers.**
    - The "How did you hear about us?" answers in Netlify Forms (D35).
22. **A: write a short results note in `docs/sweeps/`.**
    - What moved, on which engine, and which pages the engines cited.
    - What to change for January.

### Mon 28 Dec to mid January

23. **A:** row 3 (Fergus or Tradify), if the similarity check passes. It can slip to Mon 4 Jan (holiday week).
24. **A with J: the monthly sweep, first week of January.**
    - Index check of every sitemap URL.
    - If December's batch is indexed and clean, D30's step up to 2 pages a week applies. J settles that under D03.
25. **J + A: pick January's pages.**
    - The Auckland page (row 12, approved by Ivan, D56) first, then rows unblocked by his follow-up answers (ServiceM8, invoices, trades). Plumbing and HVAC (rows 10, 15) stay parked (D52).
    - Send Jordan the next batch.
26. **A: proposed context updates.**
    - Settle D30 and D37 if Johan agrees.
    - Mark the triage plan, the post 2 plan and this plan done in their headers.

## If the 21 Dec run misses D17

This is expected if the pages are crawled but not yet in the engines' answers. Don't change the protocol (AGENTS.md).

Proposed, for Johan to decide:
- a second "after" run on the same protocol about 8 weeks later (late February);
- in the meantime, more effort on Bing indexing and third-party mentions. AI answers lean on those more than on new pages.

## Blocked or not ours

| item | waits on | effect if it never comes |
|---|---|---|
| Client names and the "10 hours" figure (D53) | Ivan, and each client's agreement | Examples go on pages without names or figures. |
| Cheat sheet, 30 days, a person checks drafts (D50) | Ivan saying they're set | They stay off the site. |
| Backlog rows 5, 8, 9, 11, 13 | Ivan's follow-up answers | They stay parked. Rows 10 and 15 stay parked until there's a plumbing or HVAC client (D52). |
| T17 listings | Fergus and Simpro partner teams | No marketplace listing. Other targets carry it. |
| Case studies, podcasts, guest posts (plan 4.5) | Ivan, and each client's permission | Not in this plan. |
| GA4 and Clarity (plan 2.1) | Johan, under D22. Against the local-first rule. | Not in this plan. |
| Contact-form leads into the CRM | A site change, if Johan wants it | Leads stay readable only in Netlify. |
| Jordan's T-plan and the brief and MVP docs | The plan being shared into this repo | AGENTS.md rows stay "not yet written". |
