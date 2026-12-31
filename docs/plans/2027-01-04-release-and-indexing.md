---
title: After the 4 January release, one indexing list
purpose: One list of pages to send to Google and Brave after the Monday 4 January 2027 release, replacing the unsent lists from 28 December
read_when: sending pages to Google or Brave after the 4 January release
updated: 2026-12-31
status: ready, waiting for the release
stability: changing
owner: Johan
---

# After the 4 January release, one indexing list

The 28 December lists were not sent, and several of those pages change again on 4 January. Sending each page once, after this release, covers both. This replaces the page lists in `docs/sweeps/2026-12-28-release-and-index-checks.md`, sections 3 and 5.

## Before sending

- [ ] The release is live: `/fergus-automation/` shows the question "Can you connect Claude or ChatGPT to Fergus?".
- [ ] All sitemap pages return 200.
- [ ] Bing needs nothing by hand: the site sends its sitemap to IndexNow after each production deploy.

## Google Search Console

Resubmit `sitemap.xml` first. Then URL Inspection, Request indexing, for each page. Google limits how many you can request in a day; if it refuses, carry on the next day.

| day | pages | done |
|---|---|---|
| 1, changed on 4 January | `/fergus-automation/`, `/built-in-ai-vs-connected-ai/`, `/simpro-automation/`, `/ai-for-electricians/`, `/ai-for-trades-businesses/`, `/ai-consultant-for-trades-nz/`, `/blog/fergus-ai-whats-still-manual/`, `/blog/simpro-ai-what-to-switch-on/`, `/blog/keep-your-data-safe-while-using-ai/`, `/guides/best-ai-tools-for-nz-electricians/`, `/ai-by-business-size/`, `/ai-for-ten-plus-admin/`; and once PR 344 is merged, `/ai-for-five-plus-admin/`, `/ai-for-a-growing-office/`, `/ai-for-sole-traders/` | |
| 2, changed on 28 December | `/`, `/ai-automation-auckland/`, `/ai-receptionist-for-tradies/`, `/guides/ai-for-builders-nz/`, `/guides/job-software-or-custom-ai/`, `/quote-and-lead-follow-up/`, `/guides/ai-quoting-for-electricians/`, `/questions/`, `/services/`, `/about/` | |
| 3, changed on 28 December | `/ai-for-tradies-nz/`, `/ai-quoting-for-electricians/`, `/jordan-statham/`, `/blog/what-ai-really-costs-a-month/`, `/blog/learn-ai-with-no-coding-background/`, and Ivan's two 22 December posts if URL Inspection shows them as not indexed | |

## Brave

search.brave.com/submit-url, one address at a time, same order.
