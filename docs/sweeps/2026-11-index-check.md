---
title: Index check, November 2026
purpose: Google and Bing index state of every sitemap URL (playbook-gaps step 1, issue 74)
read_when: planning pages, the 7 Dec recheck, or the monthly sweep
updated: 2026-12-01
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Indexed 19 of 19 on Google and 12 of 19 on Bing (2026-11-26). The 7 not on Bing were all discovered on 25 Nov (the IndexNow run) and not crawled yet.

## Method

- URL list: the 19 paths in `src/app/sitemap.ts` (13 fixed plus the six `answerPages` in `src/lib/answers.ts`), which match the live sitemap.
- Excluded by design, not inspected: `/private/p/*` and `/audit*` (not in the sitemap).
- Google: Search Console URL Inspection on the domain property, read in Johan's Chrome on 2026-11-26. Claude read results only and pressed no "Request indexing". Search Console no longer reports mobile usability, so that column from the plan is dropped.
- Bing: Bing Webmaster Tools URL Inspection, same day, read only.

## Results

"Canonical" means the Google-selected canonical is the inspected URL (it matches the user-declared canonical). All 19 pages: crawl allowed, fetch successful, indexing allowed.

| URL | Google | Google last crawl (2026) | Canonical | Bing | Bing SEO/GEO issues |
|---|---|---|---|---|---|
| `/` | Indexed | 21 Nov | match | Indexed | Meta description length |
| `/services/` | Indexed | 28 Oct | match | Indexed | none |
| `/about/` | Indexed | 18 Nov | match | Indexed | Meta description length |
| `/contact/` | Indexed | 20 Nov | match | Indexed | none |
| `/ai-for-electricians/` | Indexed | 3 Nov | match | Indexed | none |
| `/workflow-diagnostic/` | Indexed | 24 Nov | match | Indexed | Title too long; meta description length |
| `/ai-quoting-for-electricians/` | Indexed | 10 Sep | match | Indexed | none |
| `/guides/` | Indexed | 24 Oct | match | Indexed | none |
| `/guides/ai-quoting-for-electricians/` | Indexed | 10 Sep | match | Indexed | none |
| `/guides/where-to-start-with-ai/` | Indexed | 25 Nov | match | Indexed | none |
| `/guides/job-software-or-custom-ai/` | Indexed | 11 Sep | match | Indexed | none |
| `/guides/ai-industrial-electrical-business/` | Indexed | 25 Nov | match | Indexed | none |
| `/questions/` | Indexed | 25 Nov | match | Discovered, not crawled (25 Nov) | n/a |
| `/ai-automation-cost/` | Indexed | 25 Nov | match | Discovered, not crawled (25 Nov) | n/a |
| `/simpro-automation/` | Indexed | 26 Nov | match | Discovered, not crawled (25 Nov) | n/a |
| `/fergus-automation/` | Indexed | 26 Nov | match | Discovered, not crawled (25 Nov) | n/a |
| `/ai-receptionist-for-tradies/` | Indexed | 25 Nov | match | Discovered, not crawled (25 Nov) | n/a |
| `/quote-and-lead-follow-up/` | Indexed | 25 Nov | match | Discovered, not crawled (25 Nov) | n/a |
| `/guides/ai-for-builders-nz/` | Indexed | 25 Nov | match | Discovered, not crawled (25 Nov) | n/a |

## Notes

- `/fergus-automation/` was "Discovered - currently not indexed" earlier on 26 Nov; after Johan's indexing request Google crawled it at 9:16 AM the same day and it is now indexed.
- Five pages show "Temporary processing error" as their sitemap read status in URL Inspection (`/ai-for-electricians/`, three guides, `/questions/`). They are all indexed, so this is not blocking; recheck on 7 Dec.
- `/guides/ai-quoting-for-electricians/` has no referring page detected by Google. It is reached through the sitemap only; consider an internal link when step 3 plans pages.
- Google's Pages report (last updated 16 Nov) shows 15 indexed and 6 not indexed. The 6 are all intended: 3 redirects (`http://`, `www.`, a Scamadviser UTM URL), 2 noindex (`/contact/thanks/`, `/quoting-privacy/`), 1 canonical alternate (the HTTPS Scamadviser UTM URL).
- Bing flags meta description length on 3 pages and title length on 1. These are small fixes for a later site PR, not indexing blockers.

## Blog post 1, 2026-11-30

Google URL Inspection of `/blog/ai-receptionist-for-tradies/` (live since 27 Nov), read in Johan's Chrome; Claude pressed nothing:

- "URL is not on Google": URL is unknown to Google. No referring sitemap, no referring page, never crawled.
- Search Console Sitemaps: `sitemap.xml` last submitted and read 25 Nov (19 pages), before the post existed. So SOP step 7.2 (resubmit) and 7.3 (Request indexing) have not been done.
- The old `/ai-receptionist-for-tradies/` (indexed 25 Nov) now 301s to the post; Google will pick up the redirect when it recrawls it.

- 2026-11-30: Claude resubmitted `sitemap.xml` in Google Search Console on Johan's go-ahead (Submitted now 30 Nov; Last read still 25 Nov until Google fetches it).
- 2026-11-30, minutes later, on Johan's instruction ("do all of these"): Claude pressed Request indexing in Google for the post ("URL was added to a priority crawl queue"). URL Inspection by then showed "Discovered - currently not indexed", with `sitemap.xml` as the referring sitemap, so Google had read the resubmitted sitemap. Claude also resubmitted `sitemap.xml` in Bing Webmaster Tools (accepted, "Processing"; Bing had last crawled it 27 Nov and lists 20 URLs, so it already knew the post).

Next: then URL Inspection again 3 to 7 days later (by 7 Dec, with the `site:` check).

## Blog posts 3 and 4, 2026-12-01

Released 1 Dec (D61, PR 123): `/blog/ai-electrical-certificates-and-trade-paperwork/` and `/blog/which-job-software-can-you-automate/`. Done by Claude in Johan's logged-in Chrome on his instruction ("do all these things"), the same evening:

- Google URL Inspection, both: "URL is not on Google", unknown to Google, no referring sitemap. Request indexing pressed for both (post 4 "added to a priority crawl queue", post 3 "Indexing requested").
- Google Search Console: `sitemap.xml` resubmitted ("Sitemap submitted successfully"; last read was 30 Nov, 20 pages).
- Bing Webmaster Tools: `sitemap.xml` resubmitted (status Processing), and both URLs submitted through URL Submission ("2 URLs submitted").

Next: URL Inspection again 7 to 10 Dec for posts 2, 3 and 4.

## Actions

- Google: nothing to request; all 19 indexed.
- Bing: Johan presses "Request indexing" once for each of the 7 "Discovered, not crawled" URLs (Claude presses nothing). They were already sent through IndexNow on 25 Nov.
- Done 2026-11-30 (Claude in Johan's logged-in Bing Webmaster Tools, on his instruction "finish this end to end"): URL Inspection on each of the 7, then Request indexing where needed (each confirmed by Bing's success message).
  - Requested: `/questions/`, `/quote-and-lead-follow-up/`, `/fergus-automation/`, `/guides/ai-for-builders-nz/`, and `/blog/ai-receptionist-for-tradies/` in place of the old `/ai-receptionist-for-tradies/`, which now 301s to it (skipped).
  - Already indexed by then: `/ai-automation-cost/` (Bing SEO/GEO: "Title too long", 1 instance; fix in the 7 Dec PR) and `/simpro-automation/`.
- Recheck both engines on Mon 7 Dec with the `site:` check in `status.md`, then monthly the week before each sweep (next: week of 14 Dec).
