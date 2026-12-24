---
title: Mobile speed check and home page blocking time, 24 December 2026
purpose: A repeatable mobile speed check with a budget, and what causes the home page's blocking time
read_when: the monthly sweep, a change that adds scripts, fonts or images, changing the analytics tag, a speed complaint
updated: 2026-12-25
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

> **Correction, 25 December: the home page is fast, and the Google tag stays as it is.** Two mobile runs on Google's own servers (pagespeed.web.dev, Lighthouse 13.9, live site):
>
> | run | LCP | TBT | CLS | speed index |
> |---|---|---|---|---|
> | 1 (score 100) | 1.6 s | 20 ms | 0 | 2.0 s |
> | 2 (Google tag seen in the report) | 2.9 s | 0 ms | 0 | 1.8 s |
>
> The seconds of blocking time below came from an overloaded laptop. The suggested tag delay was built and dropped (PR 312, closed): it would lose visits from Analytics for no measured gain. For a timing you can trust, use pagespeed.web.dev; use `npm run speed` for page weight and layout shift.

All local timings below are Lighthouse 12 simulated mobile, measured on 24 December against the live site from a busy laptop (about 500 MB of 7.8 GB free, CPU 78 to 100%, other builds and browsers running). **Treat every timing as provisional.** Sizes and CLS were stable.

## The check

```
node scripts/speed-budget.mjs https://flowstate.net.nz            # one run per page, smoke test
node scripts/speed-budget.mjs https://flowstate.net.nz --runs=3   # the reading that counts
```

Exit 0 within budget, 1 over, 2 could not measure. Run it from a quiet machine. In Git Bash, custom paths need `MSYS_NO_PATHCONV=1`.

| metric | budget | fails the check? | basis |
|---|---|---|---|
| Transfer size | 1,000 KiB | always | home 910 KiB in every full run; other pages 399 to 534 |
| CLS | 0.02 | always | 0 in every run; limit from the UI plan section 6 |
| LCP | 3,500 ms | only with 3+ steady runs | home 2.6 to 3.5 s in the saner runs, other three 1.7 to 3.1 s |
| TBT | 600 ms | only with 3+ steady runs | Google's "poor" line; no quiet measurement to set it from yet |

A timing is only a warning when there are fewer than 3 runs, `CI` is set, benchmarkIndex is under 1,000, or the runs differ by more than 2x.

benchmarkIndex alone does not catch a busy machine. One `--runs=3` pass failed three light pages on TBT (1,581 to 2,701 ms) with benchmarkIndex 1,061 to 1,163, and one home run with all JavaScript blocked still read 6,192 ms. That pass ran before the 2x rule was added.

| page (median of 3, loaded machine) | LCP ms | CLS | TBT ms | KiB | benchmarkIndex |
|---|---|---|---|---|---|
| `/` | 7,774 | 0 | 4,980 | 910 | 966 |
| `/ai-for-electricians/` | 1,756 | 0 | 2,063 | 409 | 1,123 |
| `/questions/` | 3,073 | 0 | 2,701 | 534 | 1,061 |
| `/simpro-automation/` | 1,695 | 0 | 1,581 | 399 | 1,163 |

A run took about 60 s here, so 4 pages took several minutes and `--runs=3` took 12. The "about a minute" default assumes a quiet machine and has not been checked on one. One run also timed out on this machine, and on Windows that left a headless Chrome running, which had to be closed by hand.

## Home page: what blocks the main thread

Three runs each, alternating, on the live page:

| variant | LCP ms (runs) | TBT ms (runs) | KiB |
|---|---|---|---|
| As served | 5,411 / 3,352 / 3,532 | 28,796 / 3,043 / 1,999 | 910 |
| Google tag blocked | 12,514 / 2,562 / 3,194 | 4,586 / 5,454 / 1,476 | 727 |
| All `.js` files blocked | 1,703 / 1,680 / 1,661 | 755 / 679 / 6,192 | 559 |

The TBT spread is too wide to compare variants by their totals. The long tasks within the two steadier "as served" runs (plus one earlier run) agree better. Blocking time below is each task's length over 50 ms:

| source | size | blocking time, ms (simulated) |
|---|---|---|
| Google tag, `gtm.js?id=GTM-W5RDB4B8` (two long tasks at about 6 s) | 182 KiB | 514 to 635 |
| Next.js and React chunks (`3lbm-…`, `0c98…`, `turbopack-…`), start-up and hydration | the two largest are 228 KB and 170 KB before compression | about 360 to 620 |
| The document itself: parse, style and layout | page has about 300 elements | varies, 100 ms to over 1,500 |

- `site-analytics.js` is credited with a task of about 700 ms in two runs, but its own script time is about 5 ms. The cost is probably layout or rendering that happened to start there. Not confirmed.
- Besides `gtm.js`, the only Google request is one 1 KiB `g/collect` hit.
- With every `.js` file blocked, LCP held at 1.7 s in all three runs, against 3.4 to 5.4 s as served. The LCP element is the hero image, so scripts delay when it paints or when the simulation says it can. The Google tag's share of that looks like 0.2 to 0.8 s, from noisy runs.

## Smallest suggested fix (not made)

In `public/assets/site-analytics.js` only, add the `gtm.js` script on the visitor's first tap, scroll or key press, or after a timeout (say 5 s after `load`), instead of straight away.

- **Expected gain:** up to about 0.5 to 0.6 s of lab TBT and 182 KiB of early download. That is what the tag costs when present; the delayed version itself has not been measured. A delay that only waits for `load` may gain little, because Lighthouse counts tasks until the page goes quiet.
- **Cost:** a visitor who leaves before the trigger is not counted, so GA4 page views would drop by an unknown amount. Johan decides whether that trade is worth it.
- **First check without code:** look in the Tag Manager container for tags that are not needed. Nobody has opened it for this check.

The React and Next.js cost is the framework start-up. No small fix was found or tested for it.

## Not verified

- Timings on a quiet machine, on PageSpeed Insights, or from real visitors (field data).
- That Lighthouse's simulated 4x CPU matches a real phone.
- Effect of the hero animation, `backdrop-filter` or other CSS on style and layout time.
- The script on Linux or in CI.
- A comparison with a local build: blocking requests on the live site was used instead.

Next step: run `--runs=5` on a quiet machine, then tighten the TBT and LCP budgets from that.
