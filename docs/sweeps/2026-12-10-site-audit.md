---
purpose: Post-build site audit (Jordan's plan item 2.7) of flowstate.net.nz after the 10 Dec release
date: 2026-12-10
type: measured (live production fetched 2026-12-10 with ?v=<timestamp>, compared with src/ and public/)
scope: 52 sitemap URLs, public/llms.txt (41 URLs), /robots.txt, every distinct internal link (53) and external link (69)
status: findings only, nothing fixed. No site files edited.
---

# Site audit, 10 Dec 2026

Method: fetched /sitemap.xml, /robots.txt, /llms.txt and all 52 sitemap URLs on production, parsed titles, meta, canonical, robots, H1 and every JSON-LD block, extracted visible text, and fetched each distinct internal href once without following redirects (external with redirects followed). Claims checked against `docs/decisions.md` (D06, D13, D42, D43, D45, D48, D52, D53, D54, D56, D70, D71, D76).

Severity: blocking = wrong or against a settled decision and misleading engines now; should fix = real defect or gap; nit = tidy up.

## Totals

| severity | count |
|---|---|
| blocking | 0 |
| should fix | 19 |
| nit | 21 (4 of them are "hold" rows on ranked titles that must not change) |

Passes (no finding): all 52 sitemap URLs return 200, are self-canonical and have no redirect; all 41 llms.txt URLs return 200; robots.txt allows every named crawler and points at the sitemap; all JSON-LD parses; Organization name is "Flow State" with "Flowstate" only as `alternateName` on all 51 pages that carry it; no broken `@id` reference; 176 FAQPage questions all match visible text; no duplicate titles or descriptions; "Flowstate" appears in no visible copy; no Flow State price anywhere in the schema `Offer` (D70 holds); the two 10 Dec posts' prices and percentages are all in their `figures` with sourced `claims` (D45, D76).

## 1. Sitemap vs llms.txt vs real pages

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 1.1 | `/contact/thanks/` | In the sitemap but noindex | `https://flowstate.net.nz/sitemap.xml` lists it; the page has `<meta name="robots" content="noindex, nofollow">`. Fails "every sitemap URL not noindex" | Delete the `"/contact/thanks/",` line in `src/app/sitemap.ts` | should fix |
| 1.2 | `/blog/what-ai-really-costs-a-month/`, `/blog/learn-ai-with-no-coding-background/` | No `<lastmod>` in the sitemap (50 of 52 have one) | `pageDates` in `src/lib/page-dates.ts` has no entry for either slug; `sitemap.ts` only adds `lastModified` when an entry exists | Add to `src/lib/page-dates.ts`: `"/blog/what-ai-really-costs-a-month/": { published: "2026-12-10", modified: "2026-12-10" },` and `"/blog/learn-ai-with-no-coding-background/": { published: "2026-12-10", modified: "2026-12-10" },` | should fix |
| 1.3 | `public/llms.txt` | Missing 7 live posts and 2 pages; "Last updated" stale | `https://flowstate.net.nz/llms.txt` says "Last updated: 2026-12-07". Blog section lists 5 of 12 posts. Missing from llms.txt but in sitemap: `/blog/learn-ai-with-no-coding-background/`, `/blog/what-ai-really-costs-a-month/`, `/blog/is-ai-worth-it-for-trades/`, `/blog/key-person-risk-in-ai-automations/`, `/blog/when-automations-break-silently/`, `/blog/which-job-software-can-you-automate/`, `/blog/ai-electrical-certificates-and-trade-paperwork/`, `/case-studies/`, `/privacy/`, and the homepage URL itself. Nothing in llms.txt is absent from the sitemap | Add under `## Blog` (wording from each post's card; Flow State named per D43): `- [Can I learn AI and automation with no coding background?](https://flowstate.net.nz/blog/learn-ai-with-no-coding-background/): Jordan Statham, an electrician and not a developer, on how he taught himself AI and what it cost`, `- [What does AI really cost a month to run in a small business?](https://flowstate.net.nz/blog/what-ai-really-costs-a-month/): Jordan Statham's own AI bill and how Flow State keeps trade AI costs down`, plus one line each for the other five posts. Add `- [Case studies](https://flowstate.net.nz/case-studies/)` under `## Company`, and `- [Flow State homepage](https://flowstate.net.nz/)`. Set "Last updated: 2026-12-10". Keep `/contact/thanks/` out | should fix |
| 1.4 | `/ai-makeover/`, `/quote-machine/`, `/transformation-partner/` | Live, 200, self-canonical, no noindex, in neither sitemap nor llms.txt | Fetched each: no robots meta, no `X-Robots-Tag` (`netlify.toml` only noindexes `/ads`, `/private`, `/audit*`, `/essentials`). `/ai-makeover/` is Ivan's Meta ad landing (comment in `public/_redirects`, 3 Dec); the other two are old landing pages nothing public links to | Decision for Johan/Ivan: keep `/ai-makeover/` indexable on purpose, or noindex it too. For `/quote-machine/` and `/transformation-partner/` add `<meta name="robots" content="noindex,follow">` (as `/data-deletion/` has) or `X-Robots-Tag` blocks in `netlify.toml`. Parked pages should not rank under old offers | should fix |
| 1.5 | `/quoting-privacy/` | No canonical tag | Fetched: `noindex,follow`, title "Privacy notice \| Flow State", no `rel="canonical"`. Linked only from `/workflow-diagnostic/` | Add `<link rel="canonical" href="https://flowstate.net.nz/quoting-privacy/">` in `public/quoting-privacy/index.html` | nit |
| 1.6 | `/essentials/`, `/live/` | Noindex pages linked from many indexable pages | `/essentials/` is `noindex, nofollow` and linked from 20 sitemap pages ("Take the quick quiz to get them free"); `/live/` from 3 ("free live sessions"). Intentional offer links, but they pass nothing and `/business-essentials/` already 301s to `/services/` | None needed. Leave unless Ivan wants them indexable | nit |

## 2. Robots

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 2.1 | `/robots.txt` | None | `https://flowstate.net.nz/robots.txt` has `Allow: /` for `*`, Bingbot, OAI-SearchBot, GPTBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot, Applebot-Extended, and `Sitemap: https://flowstate.net.nz/sitemap.xml` | None | pass |

## 3. Schema

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 3.1 | `/ai-automation-auckland/` | `datePublished` is in the future | Live JSON-LD BlogPosting: `datePublished: "2026-12-14"`. The page went live 4 Dec (D67; `pageDates` says published 2026-12-04). `src/app/ai-automation-auckland/page.tsx:10` has `published: "2026-12-14"` | Change line 10 to `published: "2026-12-04",` | should fix |
| 3.2 | `/ai-automation-cost/`, `/simpro-automation/`, `/fergus-automation/`, `/quote-and-lead-follow-up/`, `/ai-automation-auckland/` | BlogPosting has no `dateModified` | Live JSON-LD has `datePublished` and author but no `dateModified`. `AnswerPage.tsx` only calls `articleFields()` when the page passes `modified`; these five do not | In `src/components/AnswerPage.tsx` fallback branch add `dateModified: pageDates[path]?.modified ?? published,` (import `pageDates`). The cost, Simpro and Fergus pages were modified 2026-12-07 | should fix |
| 3.3 | `/workflow-diagnostic/` | Only FAQPage schema; no Organization, no breadcrumb, no Article | JSON-LD types on the live page: `Answer, FAQPage, Question`. It is a hand-written page under `public/` and does not get the layout's ProfessionalService block. It ranks (position 5.5 on 26 Nov) and is the getting-started page | Paste the same ProfessionalService block as `src/app/layout.tsx` (name "Flow State", alternateName "Flowstate", `@id` `https://flowstate.net.nz/#organization`) into `public/workflow-diagnostic/index.html`. Do not touch title, H1 or URL | should fix |
| 3.4 | 28 pages with a publisher block (answer pages, guides, case studies, `/ai-use-cases-for-trades/`, etc.) | Same `@id` declared twice with two types | `https://flowstate.net.nz/#organization` is `ProfessionalService` in the layout and `{"@type":"Organization","name":"Flow State","@id":".../#organization"}` as `publisher` (`AnswerPage.tsx:62`, `PageFreshness.tsx:41`). Engines merge them; strict validators warn | Use a reference, as the blog posts do: `publisher: { "@id": \`${site.url}/#organization\` }` in both files | nit |
| 3.5 | Pages authored by Ivan | Ivan Barnett is a Person with no `@id`, and the founder node in the Organization block is a separate unlinked node | `author: {"@type":"Person","name":"Ivan Barnett","jobTitle":"Founder of Flow State","url":".../about/"}` on every answer page and guide | Give Ivan `@id` `https://flowstate.net.nz/about/#ivan` in the layout `founder` node and reference it from `AnswerPage.tsx` and `PageFreshness.tsx` | nit |
| 3.6 | Jordan's posts | `worksFor` names "The Conduction Company" as a second Organization | Appears in `worksFor` on `/blog/*`, `/jordan-statham/`, `/case-studies/35-hours-a-week-back/`. This is Jordan's own business (D42), listed beside the `@id` reference to Flow State, not as Flow State's name | None. Recorded only so the audit's "name" check is not misread | pass |
| 3.7 | All pages | Date and FAQ checks | Both 10 Dec posts: BlogPosting has headline, author (`@id` `/jordan-statham/#person`), `datePublished` and `dateModified` 2026-12-10, publisher `@id` reference; FAQPage 7 and 6 questions all match visible text (8 FAQ answers on other pages differ only by spacing around inline links) | None | pass |

## 4. Same facts everywhere

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 4.1 | `/built-in-ai-vs-connected-ai/` | Other companies' prices and a percentage on a non-blog page | Visible text: "Pro is listed at NZ$59 a month", "Plus at US$61 per user a month", "paid plans from $29 to $349 a month", "After a price rise of about 30% for Lightning", "invoices over $1,000". D45 and the AGENTS.md rule allow third-party figures in a blog post's `figures` only; no decision extends it to this page | Ask Johan: either settle a decision extending D45 to this comparison page (and record each figure's source), or reword to "listed on its own pricing page" and drop "about 30%" and the dollar figures | should fix |
| 4.2 | `/quote-machine/` (parked, indexable, 1.4) | A percentage in a public quote, and plumbing in the title | `public/quote-machine/index.html:150`: "the quote's 95% built". D56 says "the 95% figure stays off (D06)". Title: "The Quote Machine for electrical and plumbing businesses"; D52 says Flow State has no plumbing clients (naming the trade is allowed, implying clients is not) | Noindex the page (1.4) and, if it stays reachable, change the quote to "almost fully built" (as the site does elsewhere) | should fix |
| 4.3 | `/` and `/services/` (component `src/components/JordanDifferentiator.tsx:45`) | Heading credits a Jordan-business result to Flow State | H2 "Over 35 hours a week back with Flow State." The text below says it is Jordan Statham's own business, "not inside a client's business". D42 and D54(c) allow the figure as his own business, never a client; quoted alone, the H2 reads as a Flow State result | Change line 45 to `Over 35 hours a week back in Jordan Statham's own electrical business.` Also on `/` the "Results" list (`src/app/page.tsx:109`) puts "35 hours a week back" beside Terry's "10 hours a week back" with no label; add "(Jordan's own business)" to the first | should fix |
| 4.4 | `/transformation-partner/` | NZ dollar bands on a public page | Form options "Under NZ$5,000", "NZ$5,000-$10,000", "NZ$10,000-$20,000", "NZ$20,000+" in a "what investment would feel realistic" question. They are the visitor's budget choices, not a Flow State price, but they are dollar figures on a public page | Ask Ivan whether this reading of D06 holds; noindexing (1.4) removes the question for search | nit |
| 4.5 | All 52 pages | Brand, place, people, claims | "Flow State" two words everywhere in visible copy and titles; "Flowstate" only in `alternateName`. Location "Based in Auckland" (51 pages); address "8A Rowe Street, Onehunga, Auckland 1061" in schema; phone 027 200 6121 on every page. "Ivan Barnett, founder" and "Jordan Statham, Partner, Business Strategy" consistent. "five years" (D71), "10+ clients" (D13), "over 10 hours a week" (D53), "over 35 hours" (D54) match. No plumbing or HVAC client claim (D52). The Terry, Dry Electrical and Leck names are used as D53 allows | None | pass |
| 4.6 | The two 10 Dec posts | Prices and percentages | Cost post: NZ$1,430, NZ$530, NZ$173.91, NZ$347.83, NZ$180.96 (Jordan's own bills, D45); NZ$400 as Flow State's view of client spend (D48, not a Flow State price); US$25/US$125 etc. (Anthropic, OpenAI, xAI pricing pages). Learn post: $35, $2,000 a month agency, $1,200 a year, $20 a month (Jordan's own business). All in `figures` with `claims` lines | None | pass |

## 5. Links

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 5.1 | all | Internal links | 53 distinct internal hrefs fetched, every one 200 with no redirect. Old URLs 301 correctly: `/blog/ai-receptionist-for-tradies/` to `/ai-receptionist-for-tradies/`, `http://` and `www` to `https://flowstate.net.nz/`; unknown URL returns 404 | None | pass |
| 5.2 | `/blog/what-ai-really-costs-a-month/` | External link redirects | `https://claude.com/blog/building-agents-with-skills-equipping-agents-for-specialized-work` redirects to `https://claude.com/resources/articles/building-agents-with-skills-equipping-agents-for-specialized-work` (200) | Update the href in `src/content/posts/what-ai-really-costs-a-month.ts` (inline link, line about Anthropic's skills) to the new URL | nit |
| 5.3 | `/blog/which-job-software-can-you-automate/` | External link redirects | `https://www.simprogroup.com/nz/pricing` redirects to `https://www.simprogroup.com/pricing`. May be a region redirect from outside NZ | Re-check from an NZ connection before changing | nit |
| 5.4 | `/built-in-ai-vs-connected-ai/` | External links redirect | `help.aroflo.com/articles/hg/justdo` and `/hg/justask-quick-start` resolve to `/articles/#!hg/...`; the page resolves but via a hash route | None needed | nit |
| 5.5 | `/blog/servicem8-ai-whats-still-manual/` and others | Redirect drops `/nz/` | `https://www.servicem8.com/nz/september-2026-update` redirects to `https://www.servicem8.com/september-2026-update` | Update the href | nit |
| 5.6 | several | External links I could not verify | 403 to automated requests (not shown to be broken): `help.tradifyhq.com` (3 article URLs), `gartner.com` press release, `globenewswire.com` Fergus release, `g2.com` (2), `capterra.com`, `au.trustpilot.com`; `linkedin.com/in/ivan-barnett-8754433b6/` returns 999 (LinkedIn bot block); `www.ai.gov.au/.../measure-return-investment` (used in `/blog/is-ai-worth-it-for-trades/`) timed out twice at 30 s, which may be a geo block | Johan to open these eight in a browser once; replace the ai.gov.au link if it fails | should fix |

## 6. Internal linking for the two 10 Dec posts

State today: every other post links to both (via the footer "related" list, first four posts), `/blog/` lists both, and `/ai-receptionist-for-tradies/` links to both. **No service page, guide, question page, about page or Jordan's page links to either post.** Both posts link out only to `/services/`, `/workflow-diagnostic/`, `/about/`, `/blog/`, `/questions/` and sibling posts (plus `/about/` as the byline). Posts are Jordan's approved copy "published as written", so the inline links below add a link and change no words; Johan decides each.

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 6.1 | `/ai-automation-cost/` (links to cost post) | No link to the cost post | Sentence: "Hosting and the AI tools themselves are your own running costs, on top of the build." Also the FAQ answer to "What does AI automation cost in NZ?" | Link "your own running costs" to `/blog/what-ai-really-costs-a-month/`. Do not change the title, H1 or URL (the page ranks 58 for cost queries, so leave the headings alone) | should fix |
| 6.2 | `/questions/` (cost post) | No link | "You also pay your own running costs for hosting and AI." under "How much does AI automation cost for a small trade business in NZ?" | Add a second link after the "What AI automation costs" link: "What AI costs a month to run" to `/blog/what-ai-really-costs-a-month/` | should fix |
| 6.3 | `/guides/where-to-start-with-ai/` (learn post) | No link | Sentence: "Use an AI tool suited to doing the work, such as ChatGPT Work, Claude Cowork, Codex or Claude Code." and, near the end, "Ask what would be needed to make your idea work, then test a manageable first step." | Link "test a manageable first step" to `/blog/learn-ai-with-no-coding-background/` ("how an electrician with no coding background taught himself") | should fix |
| 6.4 | `/about/` (learn post) | No link | "Jordan brings the good looks, the beard, and, more usefully, five years of automating his own electrical business." | Link "five years of automating his own electrical business" to `/blog/learn-ai-with-no-coding-background/` | should fix |
| 6.5 | `/jordan-statham/` (both posts) | The author page lists none of his posts | No `/blog/` links in the page text | Add a "Jordan's posts" list with both, plus `/blog/is-ai-worth-it-for-trades/` and `/blog/which-job-software-can-you-automate/`. Keep the H1 (the page ranks) | should fix |
| 6.6 | `/blog/is-ai-worth-it-for-trades/` (learn post) | No inline link | "Getting over the first hurdle of learning and implementation takes a while." and "Someone new to it could get good at it in about six months if they really put in the time." | Link "Getting over the first hurdle of learning and implementation" to the learn post | nit |
| 6.7 | `/guides/ai-for-builders-nz/` (cost post) | No link | "Most trade businesses Flow State talks to are still using ChatGPT to write scopes or emails, which is a start, but it doesn't know their prices or connect to their software." | Link "ChatGPT" to `/blog/what-ai-really-costs-a-month/` ("what the plans cost") | nit |
| 6.8 | Cost post, outbound to `/ai-automation-cost/` | Post never links to the cost page | FAQ answer: "With Flow State, the client does, on their own plan, so it's theirs. Flow State doesn't resell AI usage." | Link "on their own plan" to `/ai-automation-cost/` | should fix |
| 6.9 | Learn post, outbound to `/guides/where-to-start-with-ai/` | Post links to no guide | "Flow State's advice to any trade owner is the same: you don't need to understand code. You need to understand your business, and you already do." | Link "Flow State's advice" to `/guides/where-to-start-with-ai/` | should fix |
| 6.10 | Both posts, outbound to the person page | Byline links to `/about/`, schema author URL is `/jordan-statham/` | `src/lib/post-rules.ts:83` sets Jordan's `url: "/about/"`; JSON-LD says `https://flowstate.net.nz/jordan-statham/` | Change Jordan's `url` to `/jordan-statham/` so the byline, the schema and the entity page agree (applies to all Jordan posts) | nit |

## 7. Titles and meta descriptions

No duplicate titles or descriptions among the 52 pages; none missing. Lengths are of the full rendered title.

Over about 60 characters. "Ranked" means Search Console showed the page at position 1 to 20 on 26 Nov (`docs/data/2026-11/2026-11-26-gsc-pages.csv`) or 10 Dec, so the title must not change.

| # | page | problem | evidence | proposed fix | severity |
|---|---|---|---|---|---|
| 7.1 | `/guides/job-software-or-custom-ai/` | 92 characters | Title "Your job management software runs the job. There's still manual work around it. \| Flow State". Ranked (9.2) | Leave; ranked | nit (hold) |
| 7.2 | `/workflow-diagnostic/` | 76 characters | "Getting started with an AI partner for NZ electrical businesses \| Flow State". Ranked (5.5) | Leave; ranked | nit (hold) |
| 7.3 | `/guides/ai-industrial-electrical-business/` | 67 | Ranked (7.3) | Leave; ranked | nit (hold) |
| 7.4 | `/jordan-statham/` | 73 | "Jordan Statham: 5 years automating an NZ electrical business \| Flow State". Not in either Search Console list, new on 6 Dec | Check Search Console first; if unranked: `Jordan Statham: 5 years automating an electrical business` (58 with the suffix) | nit |
| 7.5 | `/case-studies/terry-admin-hours/` | 72 | "Over 10 hours a week back for a one-man electrical business \| Flow State" | If unranked: `Over 10 hours a week back for a one-man electrician` (57) | nit |
| 7.6 | `/ai-for-ten-plus-admin/`, `/ai-for-five-plus-admin/` | 62 and 61 | "AI for a trade office with 10 or more admin staff \| Flow State" | `AI for a trade office with 10+ admin staff` (54), `AI for a trade office with 5+ admin staff` (53) | nit |
| 7.7 | `/guides/where-to-start-with-ai/`, `/guides/ai-quoting-for-electricians/` | 63 and 62 | Positions 20.9 and 20.7 on 26 Nov, just outside the rule but moving | Leave unless Search Console shows them past 20 | nit (hold) |
| 7.8 | Descriptions over about 160 | Truncated in results | `/ai-automation-cost/` 202, `/services/` 180, `/built-in-ai-vs-connected-ai/` 178, `/ai-automation-auckland/` 173 | Trim to about 155, keeping "Flow State" in the first clause. Descriptions can change on ranked pages; titles and H1s cannot | should fix |
| 7.9 | Blog posts (12) and `/ai-receptionist-for-tradies/` | Titles do not name Flow State | e.g. "Can I Learn AI and Automation With No Coding Background?"; the other pages end "\| Flow State". Descriptions of the learn post and several others also omit it | Not for ranked or already indexed titles. For new posts, consider adding the suffix in the post template when the title is under 52 characters; at minimum name Flow State in each description | nit |
| 7.10 | Descriptions too short | Under 110 characters | `/contact/thanks/` 65 (noindex), `/case-studies/terry-admin-hours/` 103, `/privacy/` 108 | Lengthen Terry's to about 140, naming Flow State and "over 10 hours a week" | nit |

## Fix list, ordered by impact on how AI assistants and Google name Flow State

1. **4.3** Change the "Over 35 hours a week back with Flow State." heading (`JordanDifferentiator.tsx:45`) and label the home page Results item, so no engine quotes a Jordan-business result as a Flow State client result (D42, D54).
2. **1.3** Update `public/llms.txt`: add the 7 missing posts, `/case-studies/` and the homepage, and set the date to 2026-12-10. This is the file assistants read to learn which pages describe Flow State.
3. **1.2 and 3.1, 3.2** Fix dates the engines read: `lastmod` for the two new posts, the future `datePublished` on `/ai-automation-auckland/`, and the missing `dateModified` on five answer pages.
4. **6.1 to 6.5, 6.8, 6.9** Add the inbound and outbound internal links so the two new posts connect to the cost page, the cost and where-to-start guides, `/about/` and `/jordan-statham/`.
5. **1.1** Remove `/contact/thanks/` from the sitemap.
6. **4.1** Settle D45 for `/built-in-ai-vs-connected-ai/` or remove its third-party prices and "about 30%".
7. **1.4 and 4.2** Noindex `/quote-machine/` and `/transformation-partner/` (decide on `/ai-makeover/`) and drop the "95% built" quote.
8. **3.3** Add the Organization block to `/workflow-diagnostic/`.
9. **7.8** Trim the four long descriptions.
10. **5.6** Open the eight bot-blocked external links, and `ai.gov.au`, in a browser.
11. **3.4, 3.5, 5.2, 5.3, 5.5, 6.10, 7.x nits** Tidy `@id` references, the three redirected external hrefs and the Jordan byline URL.

## Could not check

- Search Console and Bing live data (read only the saved exports of 26 Nov and 10 Dec); so "ranked" above is from those exports.
- Google's rich result test, schema.org validator and any live render: schema was checked by parsing JSON-LD and cross-checking `@id` references myself.
- 8 external links return 403 or 999 to a script, and `ai.gov.au` timed out, so are unverified (5.6).
- Whether the `simprogroup.com/nz/pricing` redirect is region based (5.3).
- Page speed, image alt text, heading order, hreflang, Open Graph images and the Google Business Profile: out of scope for this pass.
- Whether CDN cache served older copies: every fetch used `?v=<timestamp>`; sitemap and pages agreed with the 10 Dec source.
