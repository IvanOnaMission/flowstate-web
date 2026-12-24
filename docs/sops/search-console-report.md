---
title: SOP, weekly Search Console report
purpose: How to turn Search Console data into a short weekly report, from exported files or the API, and how to set up API access
read_when: running or changing the weekly search report, checking which pages are not indexed, setting up Search Console API access
updated: 2026-12-24
audience: [Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

`scripts/gsc-report.mjs` prints a Markdown report: brand against non-brand, queries or pages at position 5 to 20 (closest wins), losses, and new and vanished rows. It writes no files. Volumes are small, so it shows raw counts; a change of one or two is noise.

This repo is public. Never commit the key file, and do not save API query data into the repo. To keep a report, redirect it to a folder outside the checkout: `node scripts/gsc-report.mjs --api > ../gsc-report.md` (from the main checkout).

## File mode (works today)

1. In Search Console open Performance, choose Web search and a date range (28 days), then Export, Download CSV. The download holds `Queries.csv` and `Pages.csv`. The repo's own `docs/data/` exports also work.
2. For a comparison that means something, export two ranges of the same length that do not overlap.
3. Run it, once for queries and once for pages:

```
node scripts/gsc-report.mjs <earlier.csv> <later.csv> --earlier-period 2026-10-27..2026-11-23 --later-period 2026-11-24..2026-12-21
```

The CSV files carry no dates, so without the two `--...-period` options the report warns that the lengths are unknown. It also warns when a file looks trimmed (no row without clicks under 2 or more impressions), as the 14 Dec export does: there, query totals, "new" and "vanished" are unreliable.

## API mode (set up: not done, needs Johan's agreement)

Nothing below has been done. It creates a Google Cloud project, a service account and a key, so Johan decides first. The code is tested with a fake network only and has never called Google.

It compares the last 28 days with the 28 before, ending 3 days ago, and checks every URL in the live sitemap with URL Inspection, listing those without a `PASS` verdict.

### Create the access (Johan)

1. Go to https://console.cloud.google.com/, sign in, and create a project (for example `flowstate-search-report`). No billing account should be asked for; stop if one is.
2. In that project open APIs and services, Library, search "Google Search Console API" and choose Enable.
3. Open IAM and admin, Service accounts, Create service account. Name it `search-report`. Grant it no project roles. Copy its email address.
4. Click that email, Keys, Add key, Create new key, JSON, Create. The key downloads once and cannot be downloaded again. If Google says key creation is blocked, the organisation policy `iam.disableServiceAccountKeyCreation` is on (default for organisations created from 3 May 2024): stop and decide, do not work around it.
5. Move the file out of Downloads to a folder outside any git checkout, for example `C:\Users\<you>\.secrets\gsc-key.json`.
6. In https://search.google.com/search-console open the `flowstate.net.nz` property, Settings, Users and permissions, Add user. Paste the service account's email and choose **Restricted** (view only, includes URL Inspection). You need to be an owner of the property. If the report gets HTTP 403, check this step, then consider Full.
7. Run it (PowerShell):

```
$env:GSC_KEY_FILE = "C:\Users\<you>\.secrets\gsc-key.json"
node scripts/gsc-report.mjs --api
```

The property defaults to `sc-domain:flowstate.net.nz`; set `GSC_SITE` for another, written as Search Console shows it (a URL-prefix property needs its trailing slash).

To withdraw access, remove the user in Search Console and delete the key in Google Cloud.

## Weekly routine

Run it on Monday after the release. Look first at the closest wins (non-brand), then at pages losing impressions, then at unindexed URLs. Record decisions in the usual sweep file under `docs/sweeps/`, quoting only the rows you act on.

## API facts, checked 2026-12-24

| fact | source |
|---|---|
| Search Analytics: `POST .../webmasters/v3/sites/{siteUrl}/searchAnalytics/query`, up to 25,000 rows, top rows only, dates in Pacific time | https://developers.google.com/webmaster-tools/v1/searchanalytics/query |
| URL Inspection: `POST https://searchconsole.googleapis.com/v1/urlInspection/index:inspect`; `verdict` PASS means valid | https://developers.google.com/webmaster-tools/v1/urlInspection.index/inspect |
| Scope `webmasters.readonly` covers both | same two pages |
| Quotas: inspection 2,000 a day and 600 a minute per site; Search Analytics 1,200 a minute per site | https://developers.google.com/webmaster-tools/limits |
| Service account token: RS256 JWT to `https://oauth2.googleapis.com/token`, at most 1 hour | https://developers.google.com/identity/protocols/oauth2/service-account |
