---
title: Index and similarity check, 7 December 2026
purpose: Whether the pages added 5 to 7 Dec are indexed by Google, and whether any page breaks D30's similarity or word-count rule
read_when: the monthly sweep, indexing questions, before adding more pages
updated: 2026-12-07
audience: [Johan, Ivan, agents]
status: done
stability: stable
owner: Johan
supersedes: none
---

Run on 2026-12-07 (Johan's go: "Yes, check pages") after Ivan's PRs 159 to 172 went to production. Google only; Bing not checked this time.

## Summary

- **Similarity: pass.** No pair of the 50 sitemap pages shares 50% or more of its wording (D30). The highest is 48%, between `/ai-for-tradies-nz/` and `/case-studies/` (both are mostly the same case-study cards). The six business-size pages are each well under 30% alike.
- **Word count: seven pages under 300 words**, of which five are content pages: `/guides/ai-industrial-electrical-business/` (114), `/case-studies/leck-electricals/` (253), `/guides/job-software-or-custom-ai/` (266), `/case-studies/terry-admin-hours/` (270), `/case-studies/dry-electrical/` (271), `/quote-and-lead-follow-up/` (284). `/case-studies/` (131), `/guides/` (289) and `/contact/` (238) are index or contact pages, so they're not counted against D30.
- **Google: 12 of 28 URLs checked are indexed.** Of the rest, 4 are "Discovered - currently not indexed" and 12 are "URL is unknown to Google". Google read the sitemap today (7 Dec, 44 pages discovered; the live sitemap has 50), so most of the unknown pages are only a day or two old and should be crawled soon.
- The Pages report (last updated 30 Nov) still lists `/blog/is-ai-worth-it-for-trades/`, `/blog/ai-electrical-certificates-and-trade-paperwork/` and `/blog/which-job-software-can-you-automate/` as "Crawled - currently not indexed". URL Inspection today shows all three indexed, so that report is out of date.

## Google URL Inspection (7 Dec)

| URL | state |
|---|---|
| `/questions/` | indexed |
| `/ai-automation-auckland/` | indexed |
| `/ai-for-trades-businesses/` | indexed |
| `/ai-receptionist-for-tradies/` | indexed |
| `/ai-use-cases-for-trades/` | indexed |
| `/case-studies/leck-electricals/` | indexed |
| `/blog/fergus-ai-whats-still-manual/` | indexed |
| `/blog/simpro-ai-what-to-switch-on/` | indexed |
| `/blog/tradify-ai-whats-still-manual/` | indexed |
| `/blog/is-ai-worth-it-for-trades/` | indexed |
| `/blog/which-job-software-can-you-automate/` | indexed |
| `/blog/ai-electrical-certificates-and-trade-paperwork/` | indexed |
| `/jordan-statham/` | discovered, not indexed |
| `/case-studies/35-hours-a-week-back/` | discovered, not indexed |
| `/case-studies/dry-electrical/` | discovered, not indexed |
| `/blog/servicem8-ai-whats-still-manual/` | discovered, not indexed |
| `/ai-by-business-size/` | unknown to Google |
| `/ai-for-sole-traders/` | unknown to Google |
| `/ai-for-a-first-admin-hire/` | unknown to Google |
| `/ai-for-a-growing-office/` | unknown to Google |
| `/ai-for-five-plus-admin/` | unknown to Google |
| `/ai-for-ten-plus-admin/` | unknown to Google |
| `/ai-consultant-for-trades-nz/` | unknown to Google |
| `/ai-for-tradies-nz/` | unknown to Google |
| `/built-in-ai-vs-connected-ai/` | unknown to Google |
| `/case-studies/` | unknown to Google |
| `/case-studies/terry-admin-hours/` | unknown to Google |
| `/guides/best-ai-tools-for-nz-electricians/` | unknown to Google |

Indexing was not requested during this check.

Follow-up the same day (Johan's go, "Yes, request indexing"), about an hour later: three of the five priority pages had been indexed in the meantime: `/built-in-ai-vs-connected-ai/`, `/ai-consultant-for-trades-nz/` and `/case-studies/35-hours-a-week-back/`, so 15 of 28 are now indexed. Indexing was requested for the two that weren't: `/jordan-statham/` (discovered, not indexed) and `/ai-by-business-size/` (unknown to Google). Google confirmed both with "URL was added to a priority crawl queue".

## Similarity and word count (method)

The same method as `scripts/check-posts.mts` (playbook 12.5, D30), applied to every page in the live sitemap: the text of each page's `<main>` from the production HTML, with trade, place and product names removed, compared as five-word runs. Share = shared runs divided by the smaller page's runs. Word counts are all words in `<main>`, so shared blocks (quiz link, Jordan box) count too, and the true "own words" figure is lower. Pairs at 30% or more:

| share | pages |
|---|---|
| 48% | `/ai-for-tradies-nz/` and `/case-studies/` |
| 40% | `/services/` and `/ai-for-electricians/` |
| 39% | `/simpro-automation/` and `/fergus-automation/` |
| 35% | `/` and `/services/` |
| 31% | `/` and `/ai-for-electricians/` |

All pages return 200, have `index, follow` (except `/contact/thanks/`, noindex as intended) and a self-referencing canonical. `/workflow-diagnostic/` (hand-written) has no robots meta, which defaults to index.

## Next

1. Request indexing in Google for the pages that matter most for the 21 Dec run: `/built-in-ai-vs-connected-ai/`, `/ai-consultant-for-trades-nz/`, `/jordan-statham/`, `/case-studies/35-hours-a-week-back/`, `/ai-by-business-size/`. Google allows about 10 requests a day.
2. Expand or merge the thin content pages before adding new ones, starting with `/guides/ai-industrial-electrical-business/` (114 words).
3. Check Bing (Webmaster Tools, URL Inspection or Site Explorer). IndexNow now runs after each production deploy (PR 163).
4. Look at the Pages report again after it updates: a long-standing "Crawled - currently not indexed" usually means a quality issue, not just a delay.
