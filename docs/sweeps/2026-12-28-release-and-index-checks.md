---
title: Release and index checks, 28 December 2026 release
purpose: Live check of the 28 Dec Weekly release, the list of changed pages, and what was sent to Google, Bing and Brave
read_when: submitting the changed pages, the January sweep, indexing questions
updated: 2026-12-30
audience: [Ivan, Johan, agents]
status: release checked; IndexNow sent; Google, Bing Webmaster Tools and Brave steps open
stability: changing
owner: Johan
supersedes: none
---

# Release and index checks, 28 December 2026 release

Checked 30 Dec 2026. Follows tasks 2 and 3 of `docs/plans/2026-12-24-release-and-indexing-plan.md`.

## 1. Release

- Weekly release merged into `main` on 28 Dec at 13:00 NZDT (e33aa0e, PR 317).
- All 59 sitemap pages return 200 and none is noindex.
- `/ai-automation-auckland/` contains "line up bookings for trade businesses", `/sitemap.xml` lists `/ai-makeover/`, and both 22 Dec Ivan posts return 200.
- `/blog/chatgpt-privacy-act-nz-tradies/` redirects (301) to `/blog/keep-your-data-safe-while-using-ai/`.

## 2. What changed

No copy of production was saved before the release, so the live pages were compared with the PR 301 preview. Its code matches the pre-release site except for the two Ivan posts and the files that list them. Of 59 pages, 47 changed, 2 are the Ivan posts (live since 22 Dec, not in that preview) and 10 are the same.

Many of the 47 changed only in a byline, a date, a link or the related posts. The tables below put the pages with the most new wording first.

## 3. Google (Johan)

Read 30 Dec in Search Console: sitemap last submitted 22 Dec, last read 27 Dec (before the release), Success, 58 pages. Resubmit `sitemap.xml` first, then press Request indexing:

| day | pages | done |
|---|---|---|
| 1 | `/`, `/ai-automation-auckland/`, `/simpro-automation/`, `/ai-receptionist-for-tradies/`, `/ai-for-electricians/`, `/guides/ai-for-builders-nz/`, `/guides/job-software-or-custom-ai/`, `/fergus-automation/`, `/quote-and-lead-follow-up/`, `/guides/ai-quoting-for-electricians/` | |
| 2 | `/ai-for-tradies-nz/`, `/about/`, `/blog/what-ai-really-costs-a-month/`, `/blog/learn-ai-with-no-coding-background/`, `/questions/`, `/services/`, `/ai-quoting-for-electricians/`, `/jordan-statham/`, and the two Ivan posts if URL Inspection shows them as not indexed | |

This differs from the plan's list: the five pages from PR 313 moved to day 1, and `/ai-makeover/` and the case studies came off because their text didn't change or barely did.

## 4. Bing

- **IndexNow, 30 Dec:** all 59 sitemap URLs submitted, HTTP 200. That confirms receipt, not indexing.
- **Webmaster Tools: not done.** It was signed out. After Johan signs in, inspect these nine again and resubmit those still missing: `/ai-receptionist-for-tradies/`, `/questions/`, `/ai-for-trades-businesses/`, `/blog/ai-receptionist-when-it-gets-it-wrong/`, `/blog/ai-running-a-trade-business-office/`, `/blog/simpro-lightning-built-in-or-connected/`, `/ai-for-a-first-admin-hire/`, `/ai-for-a-growing-office/`, `/ai-for-five-plus-admin/`.

## 5. Brave (Johan)

At search.brave.com/submit-url, one address at a time: the day 1 list, then day 2. Not done.

## 6. Directories, read 30 Dec

- **GoodFirms:** the profile is live at https://www.goodfirms.co/company/flow-state.
- **agencies.nz:** the profile already links the site and lists Fergus and Simpro. Its description says Jordan's company has been automating "for six years"; D71 says five. It says "electrical businesses" but not "electricians". Edit not made.
