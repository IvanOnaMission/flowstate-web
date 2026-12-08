---
title: Release-day checks, 7 December 2026
purpose: Items 9 to 12 of the end-to-end plan (post 2 after publishing, index checks, rule 4, electricians check) and the Bing title recheck
read_when: the 14 Dec release, the monthly sweep, indexing questions
updated: 2026-12-07
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Post 2 was already live and indexed before today; sitemaps resubmitted, indexing requested, IndexNow sent. Post 1 is indexed and ranks on page 1 for "ai answering for electricians nz". No H2 or title changes needed. Two things need Johan: today's scheduled release did not run, and live pages now show a price.

Scheduled run, Johan not present. Read and submitted in Johan's Chrome (Claude in Chrome), 2026-12-07, 10:30 to 10:45 NZDT. Google results are from Johan's signed-in browser, so they may be personalised.

## Release (item 9, first step)

- The Weekly release workflow had **not** run by 10:40 NZDT (cron 20:00 UTC Sunday, on the default branch `staging`). The last runs are all manual (latest 4 Dec, run 47254967958). GitHub delays or drops scheduled runs at busy times; the workflow file is unchanged on `staging`.
- Not run by hand: there was no go-ahead to, and nothing on the site is waiting. `staging` holds only 3 docs-only commits not on `main` (PRs 155, 156, 157).
- `main` is 10 commits ahead of `staging`: PRs 159 to 171 (Ivan, 5 to 7 Dec) were opened into `main` and merged by Ivan, not through `staging` as AGENTS.md and D47 say. They are live. `staging` previews are therefore behind production until `main` is merged into `staging`.

## Post 2: `/blog/key-person-risk-in-ai-automations/` (item 9)

| Check | Result |
|---|---|
| Live, plain | 200, 136,827 bytes |
| Live, `?v=1796592690` | 200, byte-identical to plain |
| Title | "What Happens to Your Automations if the Builder Leaves?" |
| Canonical, robots | self, `index, follow` |
| Schema | BlogPosting, FAQPage (9 questions), BreadcrumbList, Organization, Person × 2 |
| In live sitemap | yes (44 URLs in the sitemap) |
| Google URL Inspection | **URL is on Google**, indexed. Discovered via the sitemap, referring page `/blog/`. Last crawl 1 Dec 2026, 06:25. Canonical matches |
| Google Request indexing | pressed: "URL was added to a priority crawl queue" (page changed since the 1 Dec crawl: breadcrumbs and dates from PRs 165 and 167) |
| Google sitemap | `https://flowstate.net.nz/sitemap.xml` resubmitted: "Sitemap submitted successfully" (before: submitted and read 4 Dec, 26 discovered pages) |
| Bing sitemap | Re-submitted: "successfully submitted for processing" (before: 5 Dec, 26 URLs; 52 URLs discovered across 2 known sitemaps after) |
| IndexNow | `node scripts/submit-indexnow.mjs`: HTTP 200, 44 URLs submitted |

Post 2 went live with an earlier release (it is on `main` and was crawled 1 Dec), so today's release was not needed for it.

## Post 1 URL Inspection (item 10)

Post 1 moved: `/blog/ai-receptionist-for-tradies/` now returns 301 to `/ai-receptionist-for-tradies/` (the sitemap lists only the new URL).

| URL | Google | Last crawl | Canonical |
|---|---|---|---|
| `/blog/ai-receptionist-for-tradies/` (old) | URL is on Google, indexed | 30 Nov 2026, 10:39 | user-declared = Google-selected (itself) |
| `/ai-receptionist-for-tradies/` (new) | URL is on Google, indexed | not expanded | n/a |

Google has not recrawled the old URL since the redirect, so both are indexed for now. Expect the old one to drop out after the next crawl. No indexing was requested for post 1.

## `site:` counts (item 10)

| Engine | Count | Notes |
|---|---|---|
| Google (google.co.nz) | 29 results (3 pages: 10, 10, 9) | Includes 2 URLs that are not in the sitemap: `/business-essentials/` (now 301 to `/services/`) and `/ai-makeover/` (200). Post 2 listed. Snippets for `/services/`, `/guides/` and others still say "Flowstate" (old crawls) |
| Bing | 17 results | Includes `crm.flowstate.net.nz` (the client workspace, 302). Bing's `/services/` snippet shows the Business Essentials price |

The November baseline was 19 of 19 on Google and 12 of 19 on Bing (`2026-11-index-check.md`); the sitemap has since grown to 44 URLs.

## Rule 4: real queries against H2s (item 11)

Source: Search Console, Performance, last 28 days (8 Nov to 5 Dec): 44 clicks, 519 impressions, 55 queries (`docs/data/2026-12/2026-12-07-gsc-queries.csv`). Every click came from brand queries.

| Non-brand query (impressions, position) | Page | Matching H2 or title |
|---|---|---|
| answering service for tradies (12, 45.2); electrician answering service (3, 72.7); answering service for electricians (1, 50) | `/ai-receptionist-for-tradies/` | H1 "An AI answering service for tradies and electricians"; H2 "Is an answering service for tradies and electricians worth it?" |
| ai receptionist for tradies (11, 37.5); ai receptionist nz (3, 41.3); ai receptionist for trades (1, 64) | same | H2s "Does an AI receptionist actually work?" and five more with "AI receptionist" |
| fergus api (6, 6.2) | `/fergus-automation/` | Title and H1 "Fergus API: what it can and can't do"; H2 "What can the Fergus API and webhooks do?" |
| ai for tradies nz (2, 17.5) | `/ai-for-electricians/` | H2 "What does AI for tradies in NZ mean here?" |
| ai for trades (2, 15.5) | `/ai-for-trades-businesses/` | H2 "What is AI for trades?" |
| ai automation nz (2, 68) | `/ai-automation-cost/` | H1 "AI automation NZ: cost and what's included"; H2 "What does AI automation cost in NZ?" |
| job management software / system nz (3 and 2, 77 to 78) | `/blog/which-job-software-can-you-automate/` | "What is the best job management software in New Zealand?" |
| simpro, fergus nz, simpro nz, fergus contact | navigational, for the vendors | none needed |

Result: **no H2 changes proposed.** Each real query already has an H2 or title in its own words. PRs 170 and 171 (Ivan, 7 Dec) already aimed one page at each competing query. The volumes are tiny (12 impressions at most), so recheck at the monthly sweep.

## Electricians check (item 12)

Google.co.nz, "ai answering for electricians nz": post 1 (`/ai-receptionist-for-tradies/`, "AI receptionist and phone answering for NZ tradies ...") is the **3rd organic result on page 1**, after Talkify (Auckland electrician page) and Tamaki AI, ahead of H3llo, aiagency.nz, Syntalia, Waboom, Jodie and KiwiAgent. Six sponsored results sit around them.

Result: post 1 ranks, so **no electricians section is proposed** (triage plan row 2 stays parked). The result may be personalised (signed-in browser); recheck signed out at the 21 Dec run.

## Bing "Title too long" on `/ai-automation-cost/`

- Bing Index tab still shows "Title too long, 1 instance" (Bing's copy is from 29 Nov).
- Live URL test (10:37 NZDT): **"No SEO/GEO issues found"**, 2 markup types. The live title is now "AI automation NZ: cost and what's included | Flow State" (55 characters), changed in PR 171.
- Result: no title change proposed. Bing should clear the flag on its next crawl (IndexNow sent today).

## For Johan

1. **Prices on live pages.** PRs 159 to 171 (Ivan's) publish "Business Essentials ... NZ$6,000 with a 50% deposit" on `/ai-automation-cost/`, `/ai-consultant-for-trades-nz/`, `/ai-for-tradies-nz/`, `/built-in-ai-vs-connected-ai/`, `/services/`, and as an Offer `price: "6000"` in the site-wide schema (`src/app/layout.tsx`). D06 (settled) and AGENTS.md say no prices. Pricing is Ivan's call, and he merged it himself, but `decisions.md` has no record superseding D06. Proposed: confirm with Ivan and record a decision that replaces D06 for this one price, then update the AGENTS.md rule. Nothing changed here.
2. **Branches.** Merge `main` into `staging` through a PR so previews match production, and ask Ivan to open site PRs into `staging` (D47), or record that his PRs may go straight to `main`.
3. **Release.** Today's scheduled run hasn't appeared. Only docs are waiting, so it can wait until 14 Dec or be run by hand.
4. **Old URLs.** `/ai-makeover/` is still live (200) and indexed by Google, but not in the sitemap. Decide whether to redirect it.
