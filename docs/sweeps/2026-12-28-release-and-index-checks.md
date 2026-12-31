---
title: Release and index checks, 28 December 2026 release
purpose: Live check of the 28 Dec Weekly release, the list of changed pages, and what was sent to Google, Bing and Brave
read_when: submitting the changed pages, the January sweep, indexing questions
updated: 2026-12-30
audience: [Ivan, Johan, agents]
status: release checked; IndexNow sent; Bing rechecked; Google and Brave steps open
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
- **Webmaster Tools, URL Inspection, 30 Dec:** of the nine pages missing before, four are now indexed and five aren't. Johan's go: Request indexing pressed for those five on 30 Dec, and Bing accepted each one ("URL submitted successfully. We will review the URL for indexation"). Check them again in the January sweep.

| page | Bing says |
|---|---|
| `/questions/` | indexed |
| `/ai-for-trades-businesses/` | indexed |
| `/blog/ai-running-a-trade-business-office/` | indexed |
| `/ai-for-a-first-admin-hire/` | indexed |
| `/blog/ai-receptionist-when-it-gets-it-wrong/` | discovered, not crawled yet |
| `/ai-for-a-growing-office/` | discovered, not crawled yet |
| `/ai-for-five-plus-admin/` | discovered, not crawled yet |
| `/ai-receptionist-for-tradies/` | discovered 13 Dec, not crawled, "has some issues which are preventing indexation" (no reason given) |
| `/blog/simpro-lightning-built-in-or-connected/` | discovered 14 Dec, not crawled, same "issues" message |

## 5. Brave (Johan)

At search.brave.com/submit-url, one address at a time: the day 1 list, then day 2. Not done.

## 6. Directories, read 30 Dec

- **GoodFirms:** the profile is live at https://www.goodfirms.co/company/flow-state.
- **agencies.nz:** the profile already links the site and lists Fergus and Simpro. Its description says Jordan's company has been automating "for six years"; D71 says five. It says "electrical businesses" but not "electricians". Correction to "five years" sent for review on 30 Dec (Johan's go); the public page still showed "six years" when it was sent. Check it in the January sweep.
- **Bing Places:** the listing exists, imported from the Google profile and verified. Bing shows it as waiting for publication, 7 to 12 days. Name, phone, hours and description match Google and the address is blank. The website has no Bing UTM tag; it was left as it is, because the listing syncs from Google.
