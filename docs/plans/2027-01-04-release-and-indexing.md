---
title: After the 4 January release, one indexing list
purpose: One list of pages to send to Google and Brave after the Monday 4 January 2027 release, replacing the unsent lists from 28 December
read_when: sending pages to Google or Brave after the 4 January release
updated: 2027-01-01
status: days 2 and 3 sent to Google on 1 January; day 1 and Brave open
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
| 2, changed on 28 December | `/`, `/ai-automation-auckland/`, `/ai-receptionist-for-tradies/`, `/guides/ai-for-builders-nz/`, `/guides/job-software-or-custom-ai/`, `/quote-and-lead-follow-up/`, `/guides/ai-quoting-for-electricians/`, `/questions/`, `/services/`, `/about/` | 1 Jan, all 10 accepted |
| 3, changed on 28 December | `/ai-for-tradies-nz/`, `/ai-quoting-for-electricians/`, `/jordan-statham/`, `/blog/what-ai-really-costs-a-month/`, `/blog/learn-ai-with-no-coding-background/`, and Ivan's two 22 December posts if URL Inspection shows them as not indexed | 1 Jan, all 5 accepted; Ivan's two posts were already indexed, so not sent |

## Sent on 1 January

None of the day 2 and day 3 pages is in the 4 January release (`npm run changed:pages`, 1 January), so they went early, on Johan's go. Google answered "Indexing requested" for each of the 15. That confirms the request, not a new crawl.

The sitemap was resubmitted and read the same day: Success, 59 pages. Resubmit it after the 4 January release too.

Google's last crawl before the request, for the pages where it was read:

| page | last crawl |
|---|---|
| `/guides/ai-quoting-for-electricians/` | 9 Sep |
| `/ai-receptionist-for-tradies/` | 25 Nov |
| `/quote-and-lead-follow-up/` | 26 Nov |
| `/ai-automation-auckland/`, `/questions/` | 4 Dec |
| `/guides/job-software-or-custom-ai/` | 7 Dec |
| `/services/`, `/about/` | 21 Dec |
| `/` | 29 Dec |

Of these nine, only the home page had been crawled since the 28 December release.

## Bing, rechecked 1 January

Of the five pages missing on 30 December, `/ai-for-a-growing-office/` is now indexed. Four are still "Discovered but not crawled":

- `/ai-for-five-plus-admin/` and `/blog/ai-receptionist-when-it-gets-it-wrong/`: waiting to be crawled.
- `/ai-receptionist-for-tradies/` and `/blog/simpro-lightning-built-in-or-connected/`: "some issues which are preventing indexation", no reason given. Bing's live test of the receptionist page says "URL can be indexed by Bing" and finds no SEO issues, so nothing on the page blocks it. The Simpro post wasn't live tested.

Not submitted again: indexing was requested on 30 December. Next check 11 January.

## Brave

Johan does this by hand: the form at search.brave.com/submit-url runs a human check. The home page went in on 1 January (one address, "Success"). Brave says changes can take up to 3 days to show.

Ready now, one address at a time:

```
https://flowstate.net.nz/ai-receptionist-for-tradies/
https://flowstate.net.nz/ai-automation-auckland/
https://flowstate.net.nz/guides/ai-for-builders-nz/
https://flowstate.net.nz/guides/job-software-or-custom-ai/
https://flowstate.net.nz/quote-and-lead-follow-up/
https://flowstate.net.nz/guides/ai-quoting-for-electricians/
https://flowstate.net.nz/questions/
https://flowstate.net.nz/services/
https://flowstate.net.nz/about/
https://flowstate.net.nz/ai-for-tradies-nz/
https://flowstate.net.nz/ai-quoting-for-electricians/
https://flowstate.net.nz/jordan-statham/
https://flowstate.net.nz/blog/what-ai-really-costs-a-month/
https://flowstate.net.nz/blog/learn-ai-with-no-coding-background/
```

After the 4 January release: the day 1 pages above.
