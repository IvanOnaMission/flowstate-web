---
title: Status
purpose: Current phase, this week's focus, what is waiting on whom, and recent changes
read_when: starting a session, planning the week
updated: 2027-01-01
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Everything before 23 December 2026, including the first focus list and Ivan's earlier answers, is in `docs/status-archive-2026.md`, word for word.

## Phase
Between the "after" run and its repeat from New Zealand. The site is built out (59 pages in the sitemap); the work now is getting pages crawled, keeping facts right, and getting named on other sites. The plan is `docs/plans/2026-12-23-visibility-improvement-plan.md`.

## Results so far

| run | checks | Flow State named | note |
|---|---|---|---|
| Baseline, week of 23 Nov, from NZ | 360 | 0 | Gemini gave 4 name-only mentions |
| After run, 23 Dec, from Australia | 360 planned, 300 done | 53 | provisional until Johan reviews the hits; Claude's 60 not run |
| NZ rerun | | | date not set; sheets ready in `docs/plans/nz-rerun-2027/` |

Counted as wins (one question on one engine, named in 3 of 5 runs), December is 11 of 60. The target for late February is 18.

## This week's focus
1. **Release Monday 4 January.** What it changes: `npm run changed:pages -- https://flowstate.net.nz`.
2. **Indexing:** the 15 pages that don't change on Monday went to Google on 1 January. Left: the day 1 pages after the release, and Brave by hand (Johan). List: `docs/plans/2027-01-04-release-and-indexing.md`.
3. **Google posts, batch 2** (gbp-21 to gbp-26, 11 to 22 January): Johan reads them before 10 January, then they are scheduled. gbp-23 only after Monday's release. File: `docs/content/gbp-posts-2027-01.md`.
4. **January sweep:** the four pages Bing hasn't crawled, the agencies.nz correction, the Bing Places listing, `npm run report:facts`, `npm run check:links`.

## Waiting on

| who | what | where |
|---|---|---|
| Johan | date for the NZ rerun; review of the 53 hits (prepared: only three need reading) | `docs/plans/nz-rerun-2027/`, `docs/sweeps/2026-12-21-after-run.md` |
| Johan | Fergus partner training, before the Marketplace listing | issue 196 |
| Johan | NZBN, Apple and Yellow listings | `docs/content/listings-copy-bing-nzbn-apple-yellow.md` |
| Johan | open by hand: three Tradify help articles, and Simpro's JustDo and Lightning pages (they refuse automated reading) | the posts' source lists |
| Ivan | PR 315 (FLOW framework) with the fixes in PR 322 | GitHub |
| Johan | one real test signup on `/playbook-free/` after the 4 January release (previews don't send the form); it also shows whether `PLAN_LINK_SECRET` works | `docs/content/playbook-custom-url-email-draft.md` |
| Ivan | workbook email with the plan link, set up in Kit; the ad waits for it and for Johan's test signup | issue 193, `docs/content/playbook-custom-url-email-draft.md` |
| Johan | park or drop the Fergus or Tradify post: Jordan said no on 24 Dec, he hasn't used Tradify enough | `docs/backlog.md`, row 3 |

## Questions for Ivan
Only what Johan can't decide himself; everything else Johan settles (D22, D16).

1. The six builder and job-software questions in `docs/briefs/builders-and-job-software-questions.md`.
2. Which two clients that connect to Xero would act as references for the Xero partner listing (D79)?
3. Does the 8 to 12% band on the calculator match the trade businesses Flow State works with? The clause saying so stays off until he confirms it (D81, D82).
4. Which client is the 60-person business? Only if a page needs to name it (D72).
5. The bright blue buttons with white text on two private sales pages are hard to read (contrast 3.1, the standard asks 4.5). Darken them?

## Blockers
- Claude is blocked in the browser tool, so its 60 checks need Johan by hand. Copilot needs a Microsoft sign-in; Bing's AI answer is used instead.

## Changes since last update
2027-01-01 (later): PR 233 (personal plan pages and the bonus playbook) is merged into `staging` on Ivan's OK (Slack DM, 1 January) and Johan's go, for the 4 January release. Johan says he has saved `PLAN_LINK_SECRET` in Netlify; the test signup after the release confirms it. Against the latest `staging` the PR failed the docs index test and the lint limit, so three small fixes went in first. The pages load on the staging deploy. They are noindex, so the indexing list doesn't change.
2027-01-01: Sent 15 pages from the 28 December release to Google on Johan's go, all accepted, and resubmitted the sitemap (59 pages, Success). Google had last crawled the receptionist page on 25 November and the quoting guide on 9 September. Bing now has one more of its five missing pages; four are left. Brave has the home page only, because its form runs a human check. Ivan hasn't answered the 17 December review request in the DM. Yellow already has two Flow State listings with the street address showing: claim one, have the other removed (`docs/listings/third-party-outreach-2026-12.md`). The January check and progress report draft are scheduled for 5 January.
2026-12-31 (evening): Johan decided the training question himself, following D41: the claims come out. PR 340 is merged; PR 344 takes out the lines it missed, rewrites `/ai-for-five-plus-admin/` around one shared system, and widens the wording check so they can't come back. PR 339 (plan privacy) is merged into PR 233, which no longer conflicts with `staging`. The offer pages `/ai-makeover/` and `/quote-machine/` still list training as part of those offers.
2026-12-31 (evening): Checks that catch repeat mistakes, on Johan's go (D87, `docs/plans/2026-12-31-checks-that-catch-mistakes.md`). `npm run audit:site` now fails on wording a decision took off the site and on dashes; `npm test` fails on gaps in the docs index and reused decision numbers. No page is exempt from the wording check: PRs 340 and 344 took out the training claims it was waiting on. The workflow half waits for the 4 January release.
2026-12-31 (while Johan was away): Release check for 4 January: `staging` merges into `main` without conflicts, all checks pass, and the 10 changed pages match the indexing list. Jordan declined the Fergus or Tradify post on 24 Dec ([Slack](https://flowstatelab.slack.com/archives/C0CEPPXUK8U/p1798045434707549)); this page still had it as waiting on him. PR 339 closes the privacy gap that has held PR 233 since 14 Dec. PR 340 takes the training claim out of five pages, for when Ivan answers question 1. Nothing merged, posted or sent.
2026-12-31 (later): PRs 332 (Simpro post) and 334 (data safety post) merged on Johan's go; every score in the data post was read again on the source site. New: `npm run check:a11y` tests every page for accessibility; the 59 sitemap pages pass, and the faults it found on hand-written pages are fixed (PR 336). This file was cut to what is current; the rest is in `docs/status-archive-2026.md`.
2026-12-31: Links and speed rechecked on the live site. 91 external links: 68 ok, 1 dead, 1 moved, 21 refuse scripts. The dead one is the DeepSeek comparison in Jordan's data post; its fix is PR 334, waiting on Jordan. Speed is within budget on the four pages measured (one run each). New: `npm run report:facts` lists how old other companies' facts are, now part of the monthly sweep (PR 333).
2026-12-30 (later): Third-party facts reread. Fergus: scheduled automations run without asking each time (post fixed, PR 330; pages, PR 331), and its connector for Claude and ChatGPT is now on `/fergus-automation/`; its API is unchanged. Simpro updated its JustDo guide on 22 Dec (post update in PR 332, waiting on Johan or Ivan). ServiceM8: no change. Xero JAX: no change. AroFlo: JustAsk now comes with three seats and can go to five on request (PR 331). Tradify: price and plan unchanged; its three help articles, and Simpro's JustDo and Lightning product pages, refuse automated reading, so someone needs to open those by hand.
2026-12-30 (late): While Johan was away. Seven new internal links to pages with few links, including four of the five Bing still misses (PR 328). The scorer now counts wins (one question on one engine named in 3 of 5 runs) and can compare two runs; it gives the plan's 11 of 60 for December. Blank sheets for the NZ rerun are in `docs/plans/nz-rerun-2027/`; the date is Johan's to set.
2026-12-30 (night): Bing rechecked after Johan signed in: four of the nine missing pages are now indexed, five aren't, and indexing was requested for those five (`docs/sweeps/2026-12-28-release-and-index-checks.md`). The Bing Places listing is verified and due to publish in 7 to 12 days.
2026-12-30 (evening): Work while Johan was away; nothing posted, sent or submitted. Merged on his go to continue: SEO checks now run on every PR (PR 311, `main`, synced back in PR 320) and `npm run lint` passes (PR 321). New: `npm run changed:pages` lists what the next release changes. Drafted: Google posts gbp-22 to gbp-26 and a question pack for Ivan (PR 323), and fixes for his FLOW draft (PR 322, into his branch). Open for Ivan: "trains the team" is live on four pages, against D41 (`/simpro-automation/`, `/ai-for-ten-plus-admin/`, and the Fergus AI and Simpro AI posts). Jordan hasn't answered the eight Fergus or Tradify questions.
2026-12-30: 28 Dec release checked: all 59 sitemap pages return 200, 47 changed. IndexNow sent for all 59 (HTTP 200). Still open: Google sitemap and Request indexing, Bing Webmaster Tools (signed out) and Brave. GoodFirms profile is live; the agencies.nz profile said "six years" (D71 says five), correction sent for review 30 Dec. PRs 318 and 296 (LinkedIn numbers) merged, 291 closed as empty. Page lists: `docs/sweeps/2026-12-28-release-and-index-checks.md`.
2026-12-30: LinkedIn Monday metrics (28 Dec run, two days late): 28 followers (3 new in 28 Nov to 27 Dec, 20 in NZ); last 7 days (21 to 27 Dec, the latest LinkedIn offers) 61 impressions, 0 reactions, 1 comment, 0 reposts; per post: none posted in the last 7 days. Earlier posts, totals to date (impr/clicks/reactions/comments, LinkedIn dates 15 to 20 Dec): li-08 41/0/0/2, li-07 50/3/2/1, li-13 25/0/0/1, li-06 34/0/0/2. Raw numbers in `docs/data/2026-12/linkedin-2026-12-30.md`.
2026-12-25: Work while Johan was away; nothing merged, posted or sent. (1) PR 313 (into `staging`): step 3 of the visibility plan, five cited pages answer the baseline questions directly and name Flow State; claims checked by a second reviewer, sources and three questions for Ivan in `docs/plans/2026-12-24-cited-pages-claims.md` on that branch. (2) Home page speed is fine: 0 and 20 ms of blocking time on Google's servers, so the Google tag delay was dropped (PR 312, closed). (3) Of the 12 unclear source links, 9 open in a browser; two G2 pages and Ivan's LinkedIn still need a person.
2026-12-24: Six SEO development checks built on Johan's go (PR 310, merged into `staging`). New commands: `check:urls` (a published page can't disappear without a redirect), `check:links` (monthly external links), `speed` (mobile speed budget), `report:gsc` (Search Console exports, API optional and not set up) and `report:crawlers`. `/blog/chatgpt-privacy-act-nz-tradies/` now redirects to the data safety post. The workflow that runs the post checks, build, site audit and URL check on every PR is on `claude/seo-checks-ci`, for `main` after the 28 Dec release. Open: Jordan's DeepSeek figure and its dead source link (`docs/sweeps/2026-12-24-external-links.md`), and the Netlify plan (`docs/research/ai-crawler-tracking-2026-12.md`).
2026-12-24: Google posts now go out in two-week batches (Johan). Batch 1 is gbp-14 (at once) and gbp-15 to gbp-20 (27 Dec to 8 Jan). gbp-14 is published and gbp-15 to gbp-20 are scheduled (27, 28 and 30 Dec, 4, 6 and 8 Jan; 10:00 am, gbp-16 at 3:00 pm), confirmed in the profile's post list on 24 Dec after earlier tries that saved nothing. Not confirmed: whether Google reads those times as NZ time or as the computer's time (2 hours later in NZ). gbp-16 now says "co-founder" (D84); gbp-16 and gbp-19 have new photos. Dates: Task 4 of `docs/plans/2026-12-24-release-and-indexing-plan.md`.
2026-12-24: Release prep on Johan's go: PRs 305 and 307 merged into `staging`, and `main` merged back into `staging`, because PR 303 had gone straight into `main` and the 28 Dec release would have stopped on a conflict. Its two Ivan posts are live on production (both 200 on 24 Dec). Plan for the release, indexing, Google posts and the review follow-up: `docs/plans/2026-12-24-release-and-indexing-plan.md`. Until the release is out, merge nothing straight into `main`.
2026-12-24: Jordan's link is live (his Slack DM, 23 Dec 18:45, answering the 17 Dec request). The "Flow State" author link on https://tcco.co.nz/about/jordan-statham goes to https://flowstate.net.nz (checked 24 Dec: page returns 200, link present). The same message's three requests were already done on 23 Dec: his Auckland and receptionist-post wording is in PR 268 (on `staging`, live on 28 Dec), the Brave step is item 4 of step 7 in `docs/sops/blog-posts.md`, and gbp-18 points at `/blog/keep-your-data-safe-while-using-ai/` with his new text from the thread, word for word.
2026-12-23: After run (#189) done on 23 Dec from Australia, not 21 Dec from NZ, on Johan's go. Flow State named in 53 of 360 checks on 5 of 6 engines (pass mark 30 on 3): met on the count, provisional until Johan reviews the hits. Claude's 60 checks and the brand set (D33) not run. Copilot citations still 0; Bing has indexed 9 of the 19 URLs submitted on 14 Dec. Details: `docs/sweeps/2026-12-21-after-run.md`.
