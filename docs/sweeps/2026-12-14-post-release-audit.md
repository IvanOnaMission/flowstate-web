---
title: Post-release site audit, 14 December 2026
purpose: The plan 2.7 audit after the 14 Dec Weekly release: sitemap, robots, canonicals, schema, internal links, llms.txt against the sitemap, and the D06 and D43 text rules
read_when: the next post-release audit, the monthly sweep
updated: 2026-12-14
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Run on the live site after the release (main 14e7e80, run by hand on 13 Dec 21:48 UTC), with curl and a local script, while Johan was away. One gap found and fixed in this PR: Ivan's Privacy Act post was missing from `llms.txt` and had no link from `/questions/`.

## Results

| check | result |
|---|---|
| Sitemap | 56 URLs, all 200 |
| Canonicals | all 56 point at themselves |
| robots meta | all `index, follow`; `robots.txt` allows all, AI crawlers named, sitemap listed |
| H1 | exactly one on every page |
| JSON-LD | parses on all 56. ProfessionalService on every page; BreadcrumbList 54, FAQPage 39, Article 18, BlogPosting 26, Person 1. Organization `alternateName` "Flowstate" on all 56. The only other Organization is The Conduction Company, Jordan's employer in his author schema |
| Internal links | 68 distinct internal paths linked from the 56 pages, none broken |
| "Flowstate" in visible text | none (D43) |
| `llms.txt` against the sitemap | live file lacks 6 sitemap URLs. Staging already adds 4 of them (PR 246); `/privacy/` is left out on purpose. Missing everywhere: `/blog/chatgpt-privacy-act-nz-tradies/` (Ivan's PR 239, merged straight into `main`). **Fixed in this PR** |
| `/questions/` link to the Privacy Act post | none. **Fixed in this PR**: the "Will the AI train on my business data?" answer now links it |
| `check:posts` | 16 of 16 posts pass, no near-copy pairs, including Ivan's post |

## Figures in visible text (D06, D45)

Prices and percentages appear only in blog posts (all rendered by the post template and checked by `check:posts`), the `/blog/` index cards quoting those posts, and `/business-value-calculator/`. The calculator's benchmark percentages are D82, waiting on Ivan. `/ai-receptionist-for-tradies/` is Jordan's first post at a non-`/blog/` URL (PR 170); its figures are his own call data and named third parties, so D45 covers them. No Flow State price or result was found.

## Not checked

Bing indexing (Webmaster Tools signed out, see `2026-12-14-release-and-index-checks.md`), rich-result eligibility in Google's tester, and page speed.
