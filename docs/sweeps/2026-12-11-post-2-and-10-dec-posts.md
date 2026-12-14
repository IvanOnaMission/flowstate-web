---
title: Index checks, 11 December 2026
purpose: URL Inspection for post 2, and SOP step 7 for the two posts released on 10 Dec (D76)
read_when: the 14 Dec task, the monthly sweep, indexing questions
updated: 2026-12-11
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Post 2 is indexed in Google. Both 10 Dec posts are live and correct but not yet indexed. Two things need Johan: Request indexing for the two new posts in Google, and the Bing steps, as Bing Webmaster Tools wasn't signed in.

Scheduled run, Johan not present. Checked with curl and in Johan's Chrome (Claude in Chrome), 2026-12-11 about 11:00 NZDT.

## Post 2: `/blog/key-person-risk-in-ai-automations/`

| check | result |
|---|---|
| Google URL Inspection | URL is on Google, page is indexed. Last crawl 7 Dec 2026 10:48, Googlebot smartphone; found through the sitemap and `/blog/`; user-declared canonical is the post itself; breadcrumbs valid |
| Live fetch | 200, plain and with `?v=` |
| Sitemap | listed, `lastmod` 2026-12-06 |
| Bing | not checked: Bing Webmaster Tools showed its sign-in screen (Microsoft, Google or Facebook) and I don't know which account Johan uses there. Not a regression: 7 Dec it was already resubmitted in Bing |

Nothing to press for post 2.

## The two 10 Dec posts (D76), SOP step 7

No earlier record of step 7 for these posts: status for 10 Dec says "SOP step 7 not yet recorded", and no sweep covers it.

| check | `/blog/learn-ai-with-no-coding-background/` | `/blog/what-ai-really-costs-a-month/` |
|---|---|---|
| Fetch, plain and `?v=<time>` | 200 both, identical bytes (107,208) | 200 both, identical bytes (124,226) |
| Title | Can I Learn AI and Automation With No Coding Background? | What Does AI Really Cost a Month for a Small Business? |
| H1 | Can I learn AI and automation with no coding background? | What does AI really cost a month to run in a small business? |
| Canonical, robots | self, `index, follow` | self, `index, follow` |
| Schema | ProfessionalService, BreadcrumbList, BlogPosting (Jordan Statham, published 2026-12-10), FAQPage; all parse | same |
| Figures | NZ$1,430 and NZ$530 only, matching D76 | NZ$1,430, NZ$530, NZ$400, NZ$173 (Jordan's own bill and third-party prices, D45 and D76) |
| Sitemap | listed, `lastmod` 2026-12-10 | listed, `lastmod` 2026-12-10 |
| Google URL Inspection | Discovered, currently not indexed (found through the sitemap, not crawled yet) | URL is unknown to Google (no referring sitemap or page reported yet) |

`robots.txt` allows all crawlers and names the sitemap.

Sitemap resubmit in Google: not done again. Search Console already shows `sitemap.xml` submitted and read on 11 Dec 2026, status Success, 52 discovered pages (the sitemap has 52 `<loc>` entries). Bing: not done, signed out (see above).

## For Johan

1. Google Search Console, URL Inspection, press **Request indexing** for each:
   - `https://flowstate.net.nz/blog/learn-ai-with-no-coding-background/`
   - `https://flowstate.net.nz/blog/what-ai-really-costs-a-month/`
2. Bing Webmaster Tools: sign in, resubmit `https://flowstate.net.nz/sitemap.xml`, and submit the two post URLs (URL Submission); check post 2 there.
3. URL Inspection on the two posts 3 to 7 days after step 1 (the 14 Dec task); no AI-answer probes for them until they're indexed (SOP step 7.5).
