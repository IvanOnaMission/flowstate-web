---
title: Seeing which AI and search crawlers read flowstate.net.nz
purpose: Options for per-crawler, per-page request data on a Netlify static site, one recommendation, and what needs approval first
read_when: checking whether AI or search crawlers read a page; before adding logging, an edge function or a log drain
updated: 2026-12-24
audience: [Ivan, Johan, agents]
status: draft
stability: changing
owner: Johan
supersedes: none
---

Netlify's own Observability screen should already answer this at no extra cost and with nothing to deploy. Start there. Nothing was switched on or deployed for this study.

## Recommendation

Once a week, open the site in Netlify, go to Analytics & metrics, then Observability, search by crawler user agent (`GPTBot`, `OAI-SearchBot`, `ClaudeBot` and so on) and group by top URLs. Add Search Console's Crawl stats for Google and Bing Webmaster Tools for Bing. Build the edge function (option B) only if that leaves a real question unanswered, such as whether a new page was read more than a week ago.

First check, in Netlify, the team's plan under Billing. D77 records that Netlify keeps 7 days of request counts, which matches Pro, but that is unconfirmed. Legacy plans have no Observability.

## Options

| Option | Per crawler and page? | Plan and cost | Kept for | Deploy needed |
|---|---|---|---|---|
| A. Netlify Observability [1] | Yes by search and filter. No export or API | Credit-based Free, Personal, Pro; Enterprise. Included | 24 hours (Free, Personal), 7 days (Pro), 30 days (Enterprise) | No |
| B. Edge function that logs bot requests [3][4] | Yes, and the script can read it | Uses web requests: 2 credits per 10,000 [5] | 24 hours, or 7 days on some plans [6] | Yes |
| C. Netlify log drain [2] | Yes, full traffic log with `user_agent`, `url`, `status_code` | Enterprise only. Price not checked | Set by the receiving service | No, but needs a second service |
| D. Search Console Crawl stats [8] | Google only; sample URLs, not a full list | Free. Needs a domain or root URL property | Host status covers 90 days | No |
| E. Bing Webmaster Tools URL Inspection [9] | Bing only, one URL at a time: last crawl date | Free | Not stated | No |

Netlify groups user agents into "Crawler" and "AI Agent" (on-demand fetches) [7]. The AI Agent filter or the "Top AI searches" quick view is a fast first look.

## Option B: cost and risk

- **It need not run on every request.** A declaration can match on a header: `header = { "user-agent" = "(GPTBot|ClaudeBot|...)" }` [3]. People would not invoke it. Test whether the match is case-sensitive.
- **Cost:** small. 10,000 matched requests is about 2 credits [5]. Edge functions use no compute credits [5]. On a legacy plan they count against an invocation allowance instead [11], so check the plan first. Running out of credits pauses every project on the team [5], whatever uses them.
- **Speed:** people are unaffected when the header match works. Bots wait for one short function. The limit is 50 ms of CPU per request [4].
- **Availability:** by default a failing edge function shows an error page. Set `onError = "bypass"` so the page is served anyway [10].
- **Headers:** Netlify says custom headers do not apply to edge functions [4]. That could drop the `X-Robots-Tag: noindex` rules in `netlify.toml` for bot requests. Exclude those paths (`/private/*`, `/audit*`, `/playbook*`, `/essentials*`, `/ads/*` and the rest) and check headers on a deploy preview.
- **What to log:** user agent, path without query string, status. No IP address.

## Reading the logs

`node scripts/crawler-report.mjs <log file>` reads JSON lines (the drain fields [2], or a JSON object inside a function log message) and combined log format. It splits training, search-index and user-triggered fetches, lists sitemap pages no crawler fetched, and prints no IP addresses or human visitors' rows. For option B the input would be `netlify logs --source edge-functions --since 24h --json` [6]. The shape of that output is unconfirmed, so try it on a real sample. It cannot read option A, which has no export.

## Crawlers

| Vendor | Training | Search index | User-triggered | IP list |
|---|---|---|---|---|
| OpenAI [12] | GPTBot | OAI-SearchBot | ChatGPT-User | openai.com/gptbot.json, searchbot.json, chatgpt-user.json |
| Anthropic [13] | ClaudeBot | Claude-SearchBot | Claude-User, Claude-Agent | claude.com/crawling/bots.json |
| Perplexity [14] | none listed | PerplexityBot | Perplexity-User | perplexity.ai/perplexitybot.json, perplexity-user.json |
| Google [15][16] | Google-Extended is a robots.txt switch, never logged | Googlebot | Google-Agent, Google-GeminiNotebook | developers.google.com/static/crawling/ipranges/common-crawlers.json |
| Microsoft [17] | not confirmed | bingbot | not confirmed | bing.com/toolbox/bingbot.json (secondary source) |
| Apple [18] | Applebot-Extended is a switch, never logged; Applebot data may train models | Applebot | none listed | search.developer.apple.com/applebot.json |
| Brave [19] | none listed | no distinct user agent, so it cannot be tracked | none listed | none found |

User agents can be faked. Only an IP check against these lists proves who called, and neither the script nor option B does that. Treat counts as indications. A fetch also does not mean the page was indexed or cited.

## To approve before anything is switched on

Options A, D and E need no approval: they only read existing screens.

Option B needs:

1. **Johan:** confirm the plan and credit balance, then approve a PR adding `netlify/edge-functions/` and its `netlify.toml` declaration, checked on a deploy preview (headers, `onError`, a faked bot request, a normal browser request).
2. **Ivan:** approve logging crawler requests, and this line for the privacy page under "Visits to this website", since it is a public claim: "We also keep short-term server records of which automated crawlers, such as search engines and AI assistants, request our pages."
3. Nothing else: no new account or paid service.

Option C also needs Ivan's approval for an Enterprise plan and a receiving service, and a privacy page update naming where logs are sent. Traffic logs include visitors' IP addresses unless "Exclude PII" is on, which also removes the user agent and so breaks crawler tracking [2].

## Sources (checked 2026-12-24)

1. https://docs.netlify.com/manage/monitoring/observability/overview/
2. https://docs.netlify.com/manage/monitoring/log-drains/
3. https://docs.netlify.com/build/edge-functions/declarations/
4. https://docs.netlify.com/build/edge-functions/limits/
5. https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/
6. https://docs.netlify.com/build/functions/logs/
7. https://docs.netlify.com/manage/monitoring/observability/reference/user-agent-category/
8. https://support.google.com/webmasters/answer/9679690
9. https://www.impressiondigital.com/blog/guide-to-bing-webmaster-tools/ (third party; the official page was not read, so unconfirmed)
10. https://docs.netlify.com/build/edge-functions/optional-configuration/
11. https://docs.netlify.com/build/edge-functions/usage-and-billing/
12. https://developers.openai.com/api/docs/bots
13. https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
14. https://docs.perplexity.ai/guides/bots
15. https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers
16. https://developers.google.com/crawling/docs/crawlers-fetchers/google-user-triggered-fetchers
17. https://searchengineland.com/microsoft-list-of-bingbot-ip-addresses-released-376039 (Bing's own crawler page did not load)
18. https://support.apple.com/en-us/119829
19. https://search.brave.com/help/brave-search-crawler
