---
title: External link check, 24 December 2026
purpose: First monthly check of the site's external source links (scripts/check-links.mjs): what is dead, moved or needs a person's browser
read_when: the next monthly link check, editing the sources of a page listed here
updated: 2026-12-25
audience: [Ivan, Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Run on the live site with `node --max-http-header-size=65536 scripts/check-links.mjs`: 90 external links on 58 pages, under 20 seconds. 67 ok, 1 dead, 1 moved, 21 blocked. No page text or link was changed. On 25 December the unclear links were opened in a real browser: 9 more load, and 3 still need a person (two G2 pages refuse automated browsers, LinkedIn needs a login).

## Dead (1)

| link | on page | note |
|---|---|---|
| https://artificialanalysis.ai/models/comparisons/deepseek-v4-1-flash-vs-claude-sonnet-5-5 (404) | `/blog/keep-your-data-safe-while-using-ai/`, in the text and in Sources | **Not fixed**: no live page found that supports the whole sentence (below) |

The sentence: "On Artificial Analysis's Intelligence Index (version 5.1, December 2026), DeepSeek V4.1 Flash scored 38 at its maximum effort setting, the same as Sonnet 5.5 at its standard setting. Sonnet 5.5 at full effort scored 52, so Claude at full power is still ahead on the hardest problems." The same paragraph then gives the not-making-things-up scores of -1 and 30.

What Artificial Analysis shows today, on two model pages, under index version 5.1.1:

| figure | post | live | live page |
|---|---|---|---|
| Sonnet 5.5, standard (high) | 38 | 38 (37.7) | https://artificialanalysis.ai/models/claude-sonnet-5-5 |
| Sonnet 5.5, max | 52 | 52 | same |
| Sonnet 5.5, not making things up (max) | 30 | 30 | same |
| DeepSeek V4.1 Flash 1214, max | 38 | **40** (39.6) | https://artificialanalysis.ai/models/deepseek-v4-1-flash |
| DeepSeek V4.1 Flash 1214, not making things up (max) | -1 | -1 (-0.5) | same |

A web search result still describes a comparison page giving DeepSeek 38, but that page and its reverse-order address both return 404, and the Wayback Machine has no copy.

Options for Jordan (his post):

1. Change 38 to 40, "the same as" to "about the same as", and 5.1 to 5.1.1, and link the two model pages. Recommended. Note that Sonnet's not-making-things-up score at its standard setting is 19, not the 30 it gets at max.
2. Keep the words, drop both links, and say the scores were read on 19 December 2026. The figures then can't be checked by a reader.
3. Leave it as is until the next edit of the post. The link stays broken.

The `claims` line in the post and `docs/interviews/keep-your-data-safe-while-using-ai-answers-jordan.md` cite the same address.

## Moved permanently (1)

| link | now at | on page |
|---|---|---|
| https://www.privacy.org.nz/privacy-act-2020/privacy-principles/5/ | https://www.privacy.org.nz/privacy-principles/5/ (200, carries the quoted safeguard wording) | `/blog/keep-your-data-safe-while-using-ai/` |

The old address still redirects, so this can wait for the next edit of the post.

## Blocked: open in a browser (21)

All refused the script (403, or 999 from LinkedIn). None is known to be dead. No attempt was made to get round the blocking.

"Seen" means the second route found the page: a web search listing the address, or a page fetch. A search listing shows the page was indexed, not that it loads today.

| link | second route | on pages |
|---|---|---|
| https://au.trustpilot.com/review/simprogroup.com | seen (fetched) | `/built-in-ai-vs-connected-ai/` |
| https://help.tradifyhq.com/hc/en-us/articles/38204367222169-Use-SmartRead-to-Create-Bills-on-Tradify-Web | seen (search) | `/blog/tradify-ai-whats-still-manual/`, `/built-in-ai-vs-connected-ai/` |
| https://help.tradifyhq.com/hc/en-us/articles/39975359476889-Use-SmartWrite-to-Write-your-Quote-Invoice-Description-for-you-on-Tradify-Web | seen (search) | `/blog/tradify-ai-whats-still-manual/` |
| https://help.tradifyhq.com/hc/en-us/articles/39976197804697-Use-SmartWrite-to-Enhance-Your-Writing-on-Tradify-Web | seen (search) | `/blog/tradify-ai-whats-still-manual/` |
| https://www.capterra.com/p/166811/AroFlo/reviews/ | seen (search, page 2 of it) | `/built-in-ai-vs-connected-ai/` |
| https://www.gartner.com/en/newsroom/press-releases/2026-07-08-gartner-survey-finds-customers-are-three-times-more-likely-to-use-third-party-genai-than-company-provided-chatbots-for-customer-service | seen (search) | `/ai-receptionist-for-tradies/` |
| https://www.simprogroup.com/blog/manual-data-entry-rekeying-jobs-field-service | seen (search) | `/built-in-ai-vs-connected-ai/`, `/simpro-automation/` |
| https://www.simprogroup.com/company/press/simpro-group-unveils-lightning | seen (search) | `/blog/simpro-lightning-built-in-or-connected/`, `/blog/which-job-software-can-you-automate/` |
| https://www.techrepublic.com/article/news-apple-mac-studio-512gb-ram-price-specs/ | seen (search) | `/blog/keep-your-data-safe-while-using-ai/` |
| https://www.techspot.com/news/109248-taco-bell-slows-down-ai-drive-thru-push.html | opens (browser, 25 Dec) | `/ai-receptionist-for-tradies/`, `/blog/ai-receptionist-when-it-gets-it-wrong/` |
| https://capterra.com.au/reviews/10529/simpro-enterprise | opens, now at https://www.capterra.com.au/software/10529/simpro-enterprise (browser, 25 Dec) | `/blog/simpro-lightning-built-in-or-connected/` |
| https://www.g2.com/products/servicem8/reviews | **needs a person** | `/built-in-ai-vs-connected-ai/` |
| https://www.g2.com/products/simpro/reviews | **needs a person** | `/built-in-ai-vs-connected-ai/` |
| https://www.softwareadvice.com/cafm/simpro-enterprise-profile/reviews/ | opens (browser, 25 Dec) | `/blog/simpro-lightning-built-in-or-connected/` |
| https://developer.simprogroup.com/apidoc/?page=5b265889ce433f9710dcef721505c158 | opens (browser, 25 Dec) | `/simpro-automation/` |
| https://www.simprogroup.com/features/justdo-ai-office-assistant-field-service | opens (browser, 25 Dec) | `/blog/simpro-ai-what-to-switch-on/`, `/built-in-ai-vs-connected-ai/`, `/simpro-automation/` |
| https://www.simprogroup.com/industries/electrical-software | opens (browser, 25 Dec) | `/guides/best-ai-tools-for-nz-electricians/` |
| https://www.simprogroup.com/lightning | opens (browser, 25 Dec) | `/blog/simpro-ai-what-to-switch-on/`, `/blog/simpro-lightning-built-in-or-connected/` |
| https://www.simprogroup.com/nz/pricing | opens, redirects to https://www.simprogroup.com/pricing (browser, 25 Dec) | `/blog/which-job-software-can-you-automate/` |
| https://www.simprogroup.com/pricing | opens (browser, 25 Dec) | `/simpro-automation/` |
| https://www.linkedin.com/in/ivan-barnett-8754433b6/ | **needs a person** | `/about/` |

The worksafe.govt.nz page on `/blog/ai-electrical-certificates-and-trade-paperwork/` is fine: its response headers are too large for Node's default limit, which the flag above raises.
