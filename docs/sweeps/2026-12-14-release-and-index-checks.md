---
title: Release and index checks, 14 December 2026
purpose: The 14 Dec Weekly release check, URL Inspection and Request indexing for the two 10 Dec posts, the Bing recheck, the Search Console Pages report and the 17 Dec index recheck
read_when: the next release check, the monthly sweep, indexing questions
updated: 2026-12-17
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

The Weekly release hadn't run by 10:45 NZDT. When it runs, it publishes the calculator page, which Johan cleared at 10:44 (D81), and two new posts. Both 10 Dec posts are still not on Google; indexing was requested today. Google's old "Crawled - currently not indexed" posts have cleared. Bing was not checked because Webmaster Tools was signed out.

This was a scheduled run with Johan not present. Checked with curl, `gh` and Johan's Chrome (Claude in Chrome), 2026-12-14, 10:30 to 10:50 NZDT. The built-in browser was signed out of Search Console.

## 1. Weekly release

- **It didn't run.** The cron is Sunday 20:00 UTC (Monday 9:00 NZDT). By 21:50 UTC the Actions list showed no scheduled run for 13 Dec. The last runs were all started by hand (latest 10 Dec 18:24 UTC). The 7 Dec scheduled run started 5.5 hours late and failed. GitHub can delay or drop scheduled runs, so this one may still start later today.
- **`main`** is at 26d5507, Ivan's PR 239 (Privacy Act guide and Simpro correction). It merged straight into `main` on 14 Dec 07:20 NZDT from a `cursor/` branch, not through staging (D74 says site PRs go to staging first). Its pages are live: `/blog/chatgpt-privacy-act-nz-tradies/`, `/simpro-automation/`, `/about/` and `/blog/` all return 200.
- **What `origin/main..origin/staging` holds** (what the release would publish):

| commit | what | public change |
|---|---|---|
| f58096e (PR 238) | Business value calculator `/business-value-calculator/` | yes, new indexable page. Johan cleared it for this release (D81, PR 241, 10:44). The unsourced "businesses we work with" clause is cut. Whether D06 allows the page's percentages is D82, for Ivan |
| 60745bf (PR 235) | Blog post: Simpro Lightning, built-in or connected | yes, new post |
| c5c99c3, c8a91fe, 3a8401e, 60597ea, 4f2bb06, b9ac9d3 (PR 231) | Blog post: running a trade office with AI, moved to the 14 Dec release (Jordan's choice, exception to D30) | yes, new post |
| b8e7f86 (PR 227) | D79 recorded (partner directories) | docs only |

- **Live fetch:** `/blog/ai-running-a-trade-business-office/`, `/blog/simpro-lightning-built-in-or-connected/` and `/business-value-calculator/` return 404, as expected while the release hasn't run.
- **Not done:** the release wasn't run by hand, which is outside this task. When it runs, fetch the three pages (expect 200) and resubmit the sitemaps.

## 2. The two 10 Dec posts (D76), SOP step 7

The 11 Dec check did not record Request indexing as done, so it was pressed today.

| | `/blog/learn-ai-with-no-coding-background/` | `/blog/what-ai-really-costs-a-month/` |
|---|---|---|
| Live fetch | 200 | 200 |
| Google URL Inspection, 14 Dec | URL is not on Google: "URL is unknown to Google", no referring sitemap or page reported (11 Dec: "Discovered - currently not indexed") | URL is not on Google: "URL is unknown to Google" (same as 11 Dec) |
| Request indexing | pressed, confirmed "Indexing requested" | pressed, confirmed "Indexing requested" |
| Bing | not checked (signed out) | not checked (signed out) |

The Google sitemap was not resubmitted again. It was submitted and read on 11 Dec (see the 11 Dec note). Next step: URL Inspection again 3 to 7 days after today's request (17 to 21 Dec). That is close to the 21 Dec run, so these two posts may not be indexed in time for it.

## 3. Bing recheck

**Not done.** Bing Webmaster Tools opened on its signed-out landing page, the same as on 11 Dec. Signing in is Johan's step. A public `site:flowstate.net.nz` search on bing.com didn't give a readable result list, and it is no substitute for URL Inspection anyway. **No URLs were submitted.**

For Johan (Bing Webmaster Tools, signed in): resubmit `sitemap.xml`. Then use URL Inspection on the December pages. The 7 Dec check was site-level only (18 URLs indexed out of 50), so no per-URL list exists. Use the live sitemap's December entries, starting with the pages added since 25 Nov. Submit any that aren't indexed through URL Submission, and include the two 10 Dec posts and the 11 Dec receptionist post. Record the URLs here.

## 4. Search Console Pages report

The report was last updated on 7 Dec. It shows 45 indexed and 8 not indexed. "Crawled - currently not indexed" lists 1 URL: `/_next/static/media/d8aeca813a9ab546-s.p.18rizl4rsrl42.woff2`, a font file, last crawled 30 Nov. The three blog posts listed on 7 Dec are no longer there: `/blog/is-ai-worth-it-for-trades/`, `/blog/ai-electrical-certificates-and-trade-paperwork/` and `/blog/which-job-software-can-you-automate/`. This was a delay, not a quality problem, so no new issue is needed. A font file that isn't indexed is harmless.

Other not-indexed reasons, none new: noindex 3, page with redirect 3, alternate page with proper canonical 1.

## 5. Pitch replies and cofounderbase

- Johan's Gmail was searched for messages since 8 Dec from Fergus or PartnerStack, Simpro, Levy Street and TradeFlow (read only). There were **no replies**, only GitHub notifications. Johan's chaser to Levy Street went on 8 Dec (Gmail, sent) and has had no answer. Logged in `docs/listings/third-party-pitches-2026-11.md`.
- **cofounderbase.com is back up** (200). Flow State isn't listed (no `/agency/flowstate…` profile). `/join/` offers three tiers. **Free, $0:** no card, an unverified profile with the website shown as plain text, not a link. It goes live within 90 days, or about 48 hours with a link to proof of work. **Verified:** US$29 one-time. **Growth:** US$99 a month. The submission form takes the agency name, website and a contact email, which becomes a dashboard login. So the free listing creates an account. It wasn't submitted, because account creation needs Johan's own go. If Johan wants it: submit the free tier only, and give `/case-studies/` as the proof link to speed it up. The paid tiers are Ivan's call (D11). The site also runs "AI Agency Awards 2026", with free nominations and voting from 16 Dec. Not acted on.

## 6. After the release (14 Dec, afternoon)

The Weekly release ran by hand once `main` and `staging` were reconciled (PR 243). `main` is at 14e7e80. On production, all four new pages return 200: `/business-value-calculator/`, `/blog/ai-running-a-trade-business-office/`, `/blog/simpro-lightning-built-in-or-connected/` and `/blog/chatgpt-privacy-act-nz-tradies/`. The calculator shows the cut wording (D81) and is in the sitemap.

**Google sitemap resubmitted.** `https://flowstate.net.nz/sitemap.xml` showed "Sitemap submitted successfully". Before resubmitting it showed "last read 11 Dec, Success, 52 discovered"; afterwards it showed 56 discovered.

| Page | URL Inspection, 14 Dec | Request indexing |
|---|---|---|
| `/business-value-calculator/` | URL is unknown to Google | confirmed "Indexing requested" |
| `/blog/ai-running-a-trade-business-office/` | Discovered - currently not indexed (via sitemap; referring page `/blog/chatgpt-privacy-act-nz-tradies/`) | confirmed "Indexing requested" |
| `/blog/simpro-lightning-built-in-or-connected/` | URL is unknown to Google | confirmed "Indexing requested" |
| `/blog/chatgpt-privacy-act-nz-tradies/` | URL is unknown to Google | confirmed "Indexing requested" |

Inspect all four, plus the two 10 Dec posts, again from 17 Dec.

**Bing: done (14 Dec, afternoon, after Johan signed in).**

- **Sitemap:** resubmitted `sitemap.xml`. It was last submitted 6 Dec and crawled 12 Dec with 52 URLs. After resubmitting it showed crawled 14 Dec, Success, 56 URLs.
- **URL Inspection:** checked 24 sitemap URLs (the December pages plus `/fergus-automation/`, `/simpro-automation/` and `/questions/`). Five show "Indexed successfully": `/blog/what-ai-really-costs-a-month/`, `/ai-for-electricians/`, `/blog/servicem8-ai-whats-still-manual/`, `/blog/tradify-ai-whats-still-manual/` and `/simpro-automation/`.
- **Not indexed, "Discovered but not crawled":** the calculator and the three 14 Dec posts (discovered 14 Dec); `/blog/learn-ai-with-no-coding-background/` (10 Dec); `/blog/ai-receptionist-when-it-gets-it-wrong/` (11 Dec); `/ai-receptionist-for-tradies/` (13 Dec); `/ai-for-a-first-admin-hire/`, `/ai-for-a-growing-office/`, `/ai-for-five-plus-admin/`, `/ai-for-sole-traders/`, `/ai-for-ten-plus-admin/`, `/ai-for-tradies-nz/`, `/blog/fergus-ai-whats-still-manual/` and `/blog/simpro-ai-what-to-switch-on/` (7 Dec); `/blog/which-job-software-can-you-automate/` (1 Dec); `/fergus-automation/` and `/questions/` (25 Nov).
- **Stale redirect:** `/ai-for-trades-businesses/` shows "Not indexed as this page is a redirect", from a crawl on 2 Dec. It returns 200 today, so Bing's record is out of date.
- **URL Submission:** submitted all 19 not-indexed URLs above (quota 100 a day). Both submissions confirmed "submitted successfully". Bing had `/questions/` and `/blog/which-job-software-can-you-automate/` from earlier submissions (4 Dec and 2 Dec) but still hadn't crawled them, so they are resubmitted.
- **Not checked:** `/guides/` and `/services/`.

Re-inspect in Bing from 17 Dec, together with the Google recheck. Bing has crawled only a few of the December pages, which matters for the 21 Dec run because Copilot and ChatGPT search draw on Bing's index. IndexNow was already in place, which this note first missed: `netlify/plugins/indexnow` runs `scripts/submit-indexnow.mjs` after every production deploy and pings the whole sitemap (PR 163, live since 6 Dec). The plugin ran on the 14 Dec 10:50 release, and it fails the build on anything but HTTP 200 or 202. Bing's IndexNow report shows submissions on 25 and 26 Nov and 6, 7 and 10 Dec. At 17:32 the same day the sitemap (56 URLs) was pinged by hand, to api.indexnow.org and to www.bing.com/indexnow; both returned 200 and Bing listed 112 URLs received in the last 4 hours. So Bing has been told about every page; what is left is its crawl lag. Nothing more to build.

## 7. Recheck (17 Dec)

Checked in Johan's Chrome from about 10:45 NZ time, in Google Search Console and Bing Webmaster Tools.

| Engine | Indexed, 14 Dec | Indexed, 17 Dec |
|---|---|---|
| Google, the six December pages recorded as not indexed on 14 Dec | 0 of 6 | 6 of 6 |
| Google, all 24 pages below | not counted | 24 of 24 |
| Bing, the same 24 pages | 5 of 24 | 5 of 24 |
| Bing, `/guides/` and `/services/` | not checked | 2 of 2 |

**Google.** Every page shows "URL is on Google" and "Page is indexed". Request indexing was not pressed on any page, because none needed it. Last crawl is the date Search Console shows.

| Page | 14 Dec | 17 Dec | Last crawl |
|---|---|---|---|
| `/business-value-calculator/` | unknown to Google | indexed | 15 Dec |
| `/blog/ai-running-a-trade-business-office/` | discovered, not indexed | indexed | 14 Dec |
| `/blog/simpro-lightning-built-in-or-connected/` | unknown to Google | indexed | 14 Dec |
| `/blog/chatgpt-privacy-act-nz-tradies/` | unknown to Google | indexed | 14 Dec |
| `/blog/learn-ai-with-no-coding-background/` | unknown to Google | indexed | 14 Dec |
| `/blog/what-ai-really-costs-a-month/` | unknown to Google | indexed | 14 Dec |
| `/blog/ai-receptionist-when-it-gets-it-wrong/` | not recorded | indexed | 11 Dec |
| `/ai-receptionist-for-tradies/` | not recorded | indexed | 25 Nov |
| `/ai-for-a-first-admin-hire/` | not recorded | indexed | 11 Dec |
| `/ai-for-a-growing-office/` | not recorded | indexed | 11 Dec |
| `/ai-for-five-plus-admin/` | not recorded | indexed | 11 Dec |
| `/ai-for-ten-plus-admin/` | not recorded | indexed | 11 Dec |
| `/ai-for-sole-traders/` | not recorded | indexed | 16 Dec |
| `/ai-for-tradies-nz/` | not recorded | indexed | 16 Dec |
| `/ai-for-trades-businesses/` | not recorded | indexed | 10 Nov |
| `/ai-for-electricians/` | not recorded | indexed | 4 Dec |
| `/blog/fergus-ai-whats-still-manual/` | not recorded | indexed | 7 Dec |
| `/blog/simpro-ai-what-to-switch-on/` | not recorded | indexed | 7 Dec |
| `/blog/servicem8-ai-whats-still-manual/` | not recorded | indexed | 7 Dec |
| `/blog/tradify-ai-whats-still-manual/` | not recorded | indexed | 7 Dec |
| `/blog/which-job-software-can-you-automate/` | not recorded | indexed | 2 Dec |
| `/fergus-automation/` | not recorded | indexed | 28 Nov |
| `/simpro-automation/` | not recorded | indexed | 3 Dec |
| `/questions/` | not recorded | indexed | 4 Dec |

**Bing.** None of the 19 URLs submitted on 14 Dec has been indexed yet.

| Pages | 14 Dec | 17 Dec |
|---|---|---|
| `/blog/what-ai-really-costs-a-month/`, `/ai-for-electricians/`, `/blog/servicem8-ai-whats-still-manual/`, `/blog/tradify-ai-whats-still-manual/`, `/simpro-automation/` | indexed | indexed |
| `/guides/`, `/services/` | not checked | indexed |
| `/business-value-calculator/`, `/blog/ai-running-a-trade-business-office/`, `/blog/simpro-lightning-built-in-or-connected/`, `/blog/chatgpt-privacy-act-nz-tradies/` (discovered 14 Dec) | discovered, not crawled | no change |
| `/ai-receptionist-for-tradies/` (13 Dec), `/blog/ai-receptionist-when-it-gets-it-wrong/` (11 Dec), `/blog/learn-ai-with-no-coding-background/` (10 Dec) | discovered, not crawled | no change |
| `/ai-for-a-first-admin-hire/`, `/ai-for-a-growing-office/`, `/ai-for-five-plus-admin/`, `/ai-for-sole-traders/`, `/ai-for-ten-plus-admin/`, `/ai-for-tradies-nz/`, `/blog/fergus-ai-whats-still-manual/`, `/blog/simpro-ai-what-to-switch-on/` (7 Dec) | discovered, not crawled | no change |
| `/blog/which-job-software-can-you-automate/` (2 Dec), `/fergus-automation/`, `/questions/` (25 Nov) | discovered, not crawled | no change |
| `/ai-for-trades-businesses/` | stale redirect | stale redirect, last crawl attempt 2 Dec |

- **Resubmitted:** only `/ai-for-trades-businesses/`, at 11:01, because Bing still held the old redirect. The page returns 200, also to a Bingbot user agent. Bing confirmed the submission. The other 18 were not resubmitted in this check. `/ai-for-tradies-nz/` and `/ai-for-sole-traders/` had already gone in again on 16 Dec (see `docs/status.md`).
- **IndexNow:** Bing lists 876 URLs received in total: 25 Nov (19), 26 Nov (20), 6 Dec (406), 7 Dec (50), 10 Dec (103), 13 Dec (109), 14 Dec (113) and 15 Dec (56, the latest, at 13:35). It is still working.
- **robots.txt:** allows Bingbot. Bing knows about all these pages, but hasn't crawled them yet.

**For the 21 Dec run:** the Google side is ready. If the 19 pages are still missing from Bing that day, note it next to the results of engines that use Bing's index, since those pages can't be found there. Inspect the 19 again on 21 Dec before the run starts; there is nothing more to submit until then.
