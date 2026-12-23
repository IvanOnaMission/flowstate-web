---
title: Visibility improvement plan, after the 23 December run
purpose: What to do next so more engines name Flow State on more questions, and how to do the rerun from Auckland
read_when: choosing January's visibility work, merging the held PRs, preparing the Auckland rerun
updated: 2026-12-23
status: proposed, waits for Johan
stability: changing
owner: Johan
---

# Visibility improvement plan

Evidence: `docs/sweeps/2026-12-21-after-run.md`, the sheets behind it, and the 15 Dec source study (`docs/research/ai-answer-sources-2026-12.md`). The run was from Australia, so the order below is a best reading until the Auckland rerun.

## Where we stand

Flow State is named in 53 of 360 checks. Raw hits hide repeats, so this plan also counts **wins**: a question on one engine where at least 3 of 5 runs name us. Today that is **11 of 60** (12 questions, 5 engines run):

| question | wins on | what is in the way |
|---|---|---|
| Q6 Simpro | all 5 | nothing; protect it |
| Q2 best company for tradies | ChatGPT, Perplexity | rivals have one strong trades page; ours is split over three |
| Q1 who can automate my business | ChatGPT | same as Q2 |
| Q5 Fergus | Perplexity | others cite Australian Fergus consultants and fergus.com partner pages |
| Q11 quotes and leads | Bing | page is cited on Bing, once on ChatGPT, nowhere else |
| Q12 admin for an electrician | Perplexity | Bing cites our home page but doesn't name us; fylo.co.nz/electricians is cited most |
| Q9 builders' admin | none | Bing (5 of 5) and Perplexity (2 of 5) cite our guide without naming us |
| Q4, Q7 phone answering, receptionist | none | our page isn't in Bing's index, and no engine cited it |
| Q10 agency Auckland | none | page exists and isn't cited; agency sites win |
| Q8 job software or custom AI | none | guide is short (about 430 words) and never asks the question in its title |
| Q3 cost | none | the cited pages give figures, which D06 doesn't allow us |

**Main finding:** most of the fixes are already built. Eight PRs into `staging` are open, and seven of them were held for this run.

## Step 1. Ship what is built (Mon 28 Dec release)

Merge into `staging`, one at a time, checking each preview. All eight showed as mergeable on 23 Dec, but some may conflict once others are in.

| order | PR | helps |
|---|---|---|
| 1 | 268 Auckland and receptionist pages: calls, quotes, bookings | Q4, Q7, Q10 |
| 2 | 279 links to weakly linked pages | Q4, Q7, Q8 (crawling) |
| 3 | 272 key facts block (D83 to D85) | Q1, Q2, Q12 |
| 4 | 270 tradie index page and footer label | Q1, Q2 |
| 5 | 281 quoting guide, worked example | Q12 |
| 6 | 269 Simpro API facts | Q6 |
| 7 | 280 smaller photos, 278 site audit command | site health |

Protect Q6: PR 269 may add to `/simpro-automation/`, but its title, main heading and opening line stay as they are.

If 28 Dec is too soon over the holidays, use the 4 Jan release. Owner: Johan.

## Step 2. Get the missing pages crawled (same day as the release)

- **Bing:** resubmit the 9 pages it has "discovered but not crawled", `/ai-receptionist-for-tradies/` first, then `/questions/`. Resubmit `/ai-for-trades-businesses/`, which Bing wrongly holds as a redirect.
- **Brave:** check `site:flowstate.net.nz`, and submit the main pages if they are still missing (15 Dec study, action 2).
- **Recheck** Bing after two weeks. Target: 20 of the 24 tracked pages (14 now).

Owner: Johan, or Claude in Johan's Chrome on his go.

## Step 3. Make the cited pages name us (first half of January)

Edits to existing pages, no new URLs. Every claim comes from recorded answers. Each page gets the exact question as a heading, then a two-sentence answer that names Flow State and says what it does for that trade.

| order | page | change |
|---|---|---|
| 1 | `/guides/ai-for-builders-nz/` (Q9) | It is already cited, so this is the nearest win. Tie "Flow State" to each example inside the answer, not only in the intro. Expand from about 360 words with real builder admin tasks. |
| 2 | `/ai-for-electricians/` (Q12) | Add "Which company can automate admin for an electrician in NZ?" with the tasks, the job software and a case study link. |
| 3 | `/fergus-automation/` (Q5) | Add "Who can automate Fergus for a NZ trade business?" near the top, above the API detail. Keep the title. |
| 4 | `/guides/job-software-or-custom-ai/` (Q8) | Ask the question in the heading. Add a table: when job software is enough, when custom AI is, when both. |
| 5 | `/quote-and-lead-follow-up/` (Q11) | Light edit only: it already wins on Bing. |

Facts we don't have (builder examples above all) go into **one** interview with Ivan through `/seo-interview`, not five. Owner: Johan; Ivan for the interview.

## Step 4. Get named on other people's sites (January, in parallel)

Directories already work: three Perplexity answers named us from GoodFirms or Goodtal alone.

1. Fix the agencies.nz profile: website link, electricians, Fergus, Simpro.
2. Submit the free Clutch profile (drafted). Check that the GoodFirms and Goodtal details are right.
3. Finish the four free listings, copy ready: Bing Places first, then NZBN, Apple, Yellow.
4. Fergus partner training, then the Marketplace listing (issue #196). This is the strongest route for Q5.
5. Simpro partner directory (T17).

Johan creates accounts and approves every submission.

## Step 5. Decisions for Ivan

- **Cost (Q3).** Recommended: keep D06 and accept that Q3 stays hard. If Ivan wants to compete there, the options are a price range on the cost page (changes D06), or more third-party figures in a blog post (already allowed by D45).
- **NZ comparison post** that names other providers (15 Dec study, action 7). It could help Q2 and Q10. Only if Ivan is comfortable naming competitors.

## The Auckland rerun

**When.** Best before the held PRs reach production: it then tests the same site as the 23 Dec run, and the difference is mostly place. If that would delay the release, don't wait. Ship, note the release commit, and treat the rerun as the first reading of the improved site. A second run in late February shows whether the January work landed.

**Before starting**
- Confirm the connection is in NZ. No VPN.
- Look in Perplexity's saved memories for Flow State. Write down what is there, and change nothing without deciding it first: the baseline used the same account.
- Close other apps. The laptop has 7.8 GB of memory, and six engines at once crashed Chrome.
- Start in the morning. The five engines took about four hours of running time on 23 Dec.

**Running it**
- Same protocol: 12 questions, 6 engines, 5 runs, in new sheets, so the 23 Dec results stay as they are.
- Two engines at a time: Gemini with Bing, Google with Perplexity, then ChatGPT.
- On Bing, look for the longer AI Overview below the ads. The first pass missed it on four checks.
- Claude is blocked in the browser tool, so Johan asks its 60 by hand in incognito with web search on, or it is recorded as not run again.
- Then the 36 brand questions (D33), from the same connection.

## How we will know it worked

| measure | 23 Dec | target, late February |
|---|---|---|
| wins (question on an engine, 3 of 5 runs) | 11 of 60 | 18 of 60 |
| questions with at least one win | 6 of 12 | 9 of 12 |
| engines naming us on something other than Q6 | 3 of 5 | 5 of 5 |
| tracked pages in Bing's index | 14 of 24 | 20 of 24 |
| Copilot citations, 3 months | 0 | above 0 |

The targets are judgement, not forecasts. D17 stays the formal pass mark.

## Not in this plan

- New pages: the ones we have aren't all crawled yet.
- A new trades landing page to match Automate AI's, which is cited on Q1, Q2, Q7 and Q11. See first whether PR 270 settles our three overlapping pages.
- Paid listings or ads.
