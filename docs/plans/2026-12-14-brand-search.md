---
title: Brand search, Flow State first for its own name
purpose: Goal, targets, levers and a reading table for brand queries ("flowstate", "flow state", "flowstate nz", "flowstate ai"), so each sweep adds one row and we can see whether the work moves them
read_when: the monthly sweep, a new Search Console or Bing export, work on the site name, Google profile or listings
updated: 2026-12-15
audience: [Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Goal (Johan, 2026-12-14): flowstate.net.nz is the first result when people search for the business by name.

## Targets

| query | target | why |
|---|---|---|
| flowstate ai, flow state ai | position 1 | few other sites use this pair |
| flowstate nz, flow state nz | position 1, plus the Google profile panel | flowstate.nz (a supplement brand) held this on 24 Nov; the profile panel decides it for most people |
| flowstate consulting, flowstate software | position 1 | low volume, little competition |
| flowstate | top 3 | other businesses worldwide share the name |
| flow state | Google profile panel, page 1 | a psychology term; Wikipedia and articles own the top links, so position 1 isn't realistic |

## Levers

| # | lever | state 2026-12-14 |
|---|---|---|
| 1 | WebSite schema on the home page (`name` Flow State, `alternateName` Flowstate, D43), so Google shows the site name | merged to staging (PR 256), live after the 21 Dec release; then Rich Results Test and Request indexing for the home page (Johan) |
| 2 | Organization schema with `alternateName`, `disambiguatingDescription` (not flowstate.nz), NZBN, `sameAs` | live; `sameAs` has LinkedIn and Google Maps only. Add each listing's URL once it is live |
| 3 | "Flow State" in every title, H1 area and alt text; "Flowstate" only in schema | checked 2026-12-14: clean (only the workbook PDF's file name and the post checker use the one-word form) |
| 4 | Google profile: name Flow State (done 26 Nov); description still had "Flowstate" twice at last check | Johan, signed in. Copy in `docs/content/profile-copy-google-linkedin.md` |
| 5 | Listings with the same name and a link: Bing Places, NZBN trading name, Apple Business Connect, Yellow NZ | drafts in `docs/content/listings-copy-bing-nzbn-apple-yellow.md`; each needs Johan's sign-in |
| 6 | Directory profiles: GoodFirms (in review), Clutch, Fergus marketplace, Simpro partners | `docs/listings/`; add each live URL to `sameAs` |
| 7 | Home page title starting with the brand: "Flow State \| AI consultant for NZ electricians and trades" | merged to staging (PR 259, Johan 2026-12-15), live after the 21 Dec release. The home page gets almost no non-brand queries, so the cost is small |

## Readings

Google: Search Console, web, last 28 days; average position (impressions). Bing: Webmaster Tools, same window. Blank cells: the query had no impressions. Add one row per export; keep the raw file in `docs/data/<month>/`.

| export | engine | flowstate | flow state | flowstate ai | flow state ai | flowstate nz | flowstate consulting | source |
|---|---|---|---|---|---|---|---|---|
| 2026-11-26 | Google | 7.6 (85) | 10.2 (21) | 4.3 (3) | 5.8 (4) | | 10.0 (2) | `docs/data/2026-11/2026-11-26-gsc-queries.csv` |
| 2026-11-26 | Bing | 4.5 (27) | | | | 7.1 (7) | 5.9 (12) | `docs/data/2026-11/2026-11-26-bing-queries.csv` |
| 2026-12-07 | Google | 9.1 (87) | 10.8 (23) | 4.1 (10) | 5.0 (6) | 8.0 (1) | 6.0 (3) | `docs/data/2026-12/2026-12-07-gsc-queries.csv` |
| 2026-12-14 | Google | 8.6 (80) | 8.3 (25) | 4.7 (10) | 4.5 (6) | | 6.5 (4) | `docs/data/2026-12/2026-12-14-gsc-queries.csv` |

Read across exports with care: the windows overlap (28 days each), so a week-on-week change is mostly the same searches. Compare a reading with one at least 28 days older. The first reading with the WebSite schema live can't come before mid-January.
