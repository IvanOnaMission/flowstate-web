# What AI answers retrieve and cite for NZ trade automation (2026-12-15)

This study ran three buyer questions through ChatGPT, Perplexity, Gemini, Google AI Overviews, Bing AI Mode and Claude. For each answer it records the pages the engine retrieved and the pages it cited, and from that what we need to change on our own pages and on third-party ones.

Raw data, one row per page per answer: `docs/research/data/ai-answer-sources-2026-12.csv` (engine, prompt, url, retrieved, opened, cite_order). For Google, Bing and Claude only the cited links are known, so their rows are cited pages in the order shown. The raw answer JSON stays out of this public repo because it holds account details. Johan has it locally.

## Method

- **Prompts.** They deliberately avoid the wording of baseline Q1–Q12, so the 21 Dec after run stays clean:
  - P1 "Which companies in New Zealand set up AI automation for electricians and other tradies?"
  - P2 "I own an electrical business in Auckland. Who can set up AI to answer our calls, write quotes and book jobs?"
  - P3 "Can someone automate Fergus or Simpro with AI for a trade business in New Zealand?"
- **ChatGPT** (gpt-6-2-thinking, Temporary Chat). The raw JSON came from `/backend-api/conversation/<id>`. It lists every page retrieved (`search_result_groups`) and every page cited (the `<Cite refs>` in the answer). It no longer shows the search queries it sent (the fan-out queries), only "searching N websites". A 4th prompt failed when ChatGPT reported "account switched", and we left the account alone.
- **Perplexity** (Pro, logged in, `personalized: false`). The raw JSON came from `/rest/thread/<id>`. It held 10 retrieved results per answer, with citation numbers. Its only search step was the question as typed, with no fan-out.
- **Gemini** (temporary chat). It doesn't expose sources in the page. We collected the URL behind each citation chip, but a "+1" chip hides a second source. Gemini P3 wasn't captured, because Chrome stopped responding.
- **Google AI Overviews** (google.co.nz, logged in, `hl=en`). We expanded the overview and collected its source links and the organic results under it.
- **Bing AI Mode** (`bing.com/copilotsearch`, `cc=NZ`). We read the answer and its source links from the page.
- **Claude** (claude.ai incognito chat, Opus 5.5, web search on). It is the only engine that still shows its fan-out queries ("Searched the web"). P2 ran as a follow-up in the same chat as P1, so it carries P1's context; P1 and P3 each ran in a fresh chat.
- **Brave Search** spot check, because Claude's results looked unlike Google's and Bing's (see "Claude and Brave"). Anthropic doesn't say which search index Claude uses, so this is a lead, not a finding.
- **Not run:** Gemini P3. Gemini froze Chrome on the first attempt, and a second run would have left a chat in the account history.
- **Bias to keep in mind.** The ChatGPT and Perplexity accounts are the ones used for Flow State work. ChatGPT temporary chats can still draw on saved memories. Treat our strong ChatGPT ranking as an upper bound, not as proof.

## Scorecard

| Engine | P1 companies | P2 Auckland electrician: calls, quotes, bookings | P3 Fergus / Simpro |
|---|---|---|---|
| ChatGPT | Named 1st. Cited the home page and `/ai-for-electricians/` (44 pages retrieved) | Named 1st. Cited `/ai-consultant-for-trades-nz/`, `/questions/` and `/ai-automation-cost/` (82 pages retrieved) | Named 1st. Cited the home page, the 35-hours case study and the job-software blog post (44 retrieved) |
| Perplexity | Named 1st. Cited the home page (1 of 10) | Named 1st. Cited the home page (1 of 10) | Named in 3rd paragraph, but **through agencies.nz**: no flowstate.net.nz page retrieved |
| Gemini | Named 1st. Cited `/ai-automation-auckland/` | **Not named.** Cited Automate AI, Sophiie, Talkify, Stride AI, Traffik and ServiceM8 instead | not captured |
| Google AI Overview | Named 1st. Cited the home page and `/ai-for-tradies-nz/`. **Said "starting builds are listed from NZ$6,000"** | Named, but only under "custom setup agencies", after six receptionist products. Cited `/ai-for-sole-traders/` | Named and recommended ("Flow State's Fergus automation guide"). Cited `/fergus-automation/` and `/ai-consultant-for-trades-nz/`. **Said "starting builds around NZ$5,000–$6,000"** |
| Bing AI Mode | Named 1st ("one of the most established"). Cited `/ai-for-electricians/` and the home page, with the 35-hours case study | **Not named.** FirstVoice, IntelliConnect, QuikTalk AI, AnswR and Postpaid AI instead, several from city pages | Named 1st ("the most established provider"). Cited `/simpro-automation/`. **Said Fergus has "no public API"**, which our Fergus page contradicts |
| Claude | **Not named.** No flowstate.net.nz page in the results | **Not named** (follow-up chat) | **Not named.** Named Leadica and Virtual Coastie from their fergus.com marketplace listings |

So Flow State is named in 12 of 17 captured answers. The baseline was 0 of 360 checks (protocol questions, mid-November). Three gaps stand out:

- **P2, the Auckland calls-and-bookings question.** Named first only by ChatGPT and Perplexity; missing from Gemini, Bing and Claude, and buried in Google.
- **Claude.** Missing from all three answers. Claude never retrieved a Flow State page.
- **The stale NZ$6,000.** Gemini and Google's AI Overview both still quote it, in two different answers.

## Retrieved but not cited

ChatGPT retrieved 9 to 13 Flow State pages per answer and cited 2 or 3. The pages it read but didn't use:

- `/ai-for-tradies-nz/`, `/ai-for-trades-businesses/` and `/ai-consultant-for-trades-nz/` overlap on the same question. The home page or one of them wins; the others add nothing.
- `/fergus-automation/` and `/simpro-automation/` were retrieved for P3, but the answer cited the home page, the case study and the blog post instead. Their titles ("Fergus API: what it can and can't do", "Simpro automation for NZ electrical contractors") are close to the question. Their content didn't give a quotable answer to "can someone do this for me?".
- `/ai-receptionist-for-tradies/` was never retrieved by any engine, even for P2. P2 is exactly its topic.
- `/ai-automation-auckland/`, `/quote-and-lead-follow-up/` and `/guides/ai-quoting-for-electricians/` were retrieved and not cited.

Third-party pages that were retrieved but not cited, and that matter:

- agencies.nz (specialty and Auckland pages)
- levystreet.com compare pages
- the TradeFlow guide
- fergus.com `/nz/llm-info/`
- the r/nzbusiness thread
- servicem8.com's AI page

## Claude and Brave

Claude's fan-out queries, the only ones any engine showed:

- P1: "AI automation for tradies New Zealand", "AI receptionist electricians NZ", "AI agency tradies NZ quoting automation plumbers electricians"
- P2: "Auckland AI voice agent tradies booking quoting setup"
- P3: "Fergus job management API integration AI automation", "Simpro API AI automation integration", "AI automation consultant Fergus Simpro New Zealand tradies"

The three main Flow State queries are in that list. Google and Bing put Flow State first for similar wording, yet Claude got none of our pages back. What it cited instead:

- **Directories and marketplaces:** clutch.co, zipleaf.co.nz, fergus.com `/marketplace/leadica/` and `/marketplace/virtual-coastie/`, marketplace.simprogroup.com (an AI receptionist app). In P3 Claude named its only two NZ providers straight from fergus.com marketplace listings.
- **Vendor pages one per trade:** waboom.ai `/ai-voice-agents/electricians` and its tradie blog posts.
- **News and docs:** itbrief.co.nz, Zapier's Fergus page, Fergus API listings on jentic.com and mcpmarket.com.

Brave Search, checked the same day, returns exactly one flowstate.net.nz page for `site:flowstate.net.nz`: `/about/`, under its old title "Flowstate - AI partner for NZ electrical businesses". For "AI automation for tradies New Zealand" Brave's top results are manatech.nz, automatethetrades.com, Reddit and aiagentagency.co.nz; Flow State isn't there. Anthropic's help page doesn't name Claude's search provider, so we can't say Claude uses Brave. But whichever index it is, it doesn't hold our pages, and Brave is the cheapest index to fix (action 2).

## Which pages get cited

1. **A vendor page whose title repeats the question's nouns.** Examples:
   - AgentWorks `/ai-for-tradies-nz/`
   - Automate AI `/industries/construction/` and `/locations/auckland/`
   - Stride AI `/tradesandconstruction/` and `/auckland/`
   - Talkify `/electrician/auckland`
   - Sophiie `/location/nz`

   They are short pages, one per trade, city or service: the template-built pattern. These beat general "about us" pages. Gemini P2 picked six of them over any Flow State page.
2. **Directories and vendor-written roundups.**
   - Perplexity P1 cited Levy Street's "AI automation agencies in NZ (2026)", and ChatGPT retrieved Wisely's "10 AI automation companies NZ".
   - Both are written by a vendor that ranks itself first, and neither lists Flow State.
   - agencies.nz lists Flow State on its AI-automation and workflow-automation pages. Perplexity P3 named Flow State only from that listing.
3. **Official help docs for integration facts.** help.fergus.com (Zapier, API tokens) and the Simpro API forum were cited for "can it be done". Sync360's `/integrations/simpro/` and Tusk Digital's trade-software page were cited for "who does it".
4. **Concrete, quotable specifics.** The engines lifted the following and put them in tables:
   - suburb
   - phone number
   - setup time
   - a named worked example (Invenix: "a Hamilton electrician… 94% of calls answered")
   - "free consultation"
   - integrations by name
   - "a person approves every price"

   Pages that stay general got retrieved and dropped.

## Formats that win

- Each answer is a **comparison table** (company · trade focus · key automations and integrations · pricing or model) or a shortlist, followed by "questions to ask a provider". Pages that state those four fields plainly get used for the rows.
- **"Pricing / model" is a column in every table.** Flow State showed as "custom pricing", which is fine under D06. But one Gemini run showed "Business Essentials from NZ$6,000", a price D70 took off the site on 7 Dec. Engines still hold the old copy.
- The Perplexity and Gemini answers end with a buyer checklist:
  - Does it integrate with ServiceM8, Xero or Simpro?
  - Is quote approval kept human?
  - How are urgent calls handed over?
  - What are setup and monthly costs?

  A page that answers those questions directly maps onto the answer.

## Ranked actions

Ranked by gain per hour. Each item says who decides it under AGENTS.md.

1. **Remove the stale NZ$6,000 from AI caches (Johan). Most urgent: it breaks D06/D70 in public answers today.**
   - Google's AI Overview quoted it for P1 ("starting builds are listed from NZ$6,000") and P3 ("around NZ$5,000–$6,000"), and Gemini for P1. Google's snippet of the guides page was still dated 7 Dec.
   - Checked 15 Dec: no live page or schema carries it (home, `/services/`, `/ai-automation-cost/`, `/ai-consultant-for-trades-nz/`, `/ai-for-tradies-nz/`, `/built-in-ai-vs-connected-ai/`, `/ai-automation-auckland/`). The engines are answering from older copies.
   - Request re-indexing of the pages that had it (the five pages the 7 Dec release-day sweep lists: `/ai-automation-cost/`, `/ai-consultant-for-trades-nz/`, `/ai-for-tradies-nz/`, `/built-in-ai-vs-connected-ai/`, `/services/`, plus the home page for the site-wide schema) in Search Console and Bing Webmaster.
   - Also request indexing of `/guides/` and `/ai-for-sole-traders/`, which the AI Overview cited for P2.
   - Re-ask Gemini and Google once in January.
2. **Get the site into Brave Search (Johan, 15 minutes).**
   - Brave holds only `/about/`, under an old title. Submit the home page, `/ai-for-electricians/`, `/ai-receptionist-for-tradies/`, `/ai-automation-auckland/`, `/fergus-automation/`, `/simpro-automation/` and `/services/` at search.brave.com/submit-url. Brave describes that form as a re-fetch request, so new URLs may not take; recheck `site:flowstate.net.nz` on Brave in a week.
   - Nothing on our side blocks it: robots.txt allows all crawlers, and the pages return 200 to Brave's, ClaudeBot's and Claude-SearchBot's user agents (checked 15 Dec).
   - Why it ranks this high: Claude missed us in all three answers, and Brave is the one index where we can see we're missing. If Claude doesn't use Brave, the cost was 15 minutes.
3. **Fix the agencies.nz profile (Johan; content per existing copy).**
   - It is the only third-party page that put Flow State into an answer it wasn't otherwise in (Perplexity P3).
   - The specialty pages show no link to flowstate.net.nz. Add the website link, and make the description name electricians, Fergus and Simpro.
   - Check the Simpro-integration specialty that ChatGPT retrieved and add Flow State to it if it isn't there. Use the profile copy in `docs/content/profile-copy-google-linkedin.md`.
4. **Make `/ai-receptionist-for-tradies/` and `/ai-automation-auckland/` answer P2 (Johan; claims from recorded answers only).**
   - **16 Dec: built in PR 268, not merged.**
   - Both pages exist, but no engine used either for "Auckland electrician, answer calls, write quotes, book jobs". P2 is now the weakest question: missing from Gemini, Bing and Claude, and placed after six receptionist products by Google.
   - What won P2 everywhere: one page per trade and city that names the service in its title (ReceptFlow `/ai-receptionist-for-electricians-in-auckland`, Talkify `/electrician/auckland`, AnswR `/locations/auckland`, Postpaid `/nz/auckland`).
   - First step done on this branch: `/ai-automation-auckland/` now links to the answering-service page and to `/ai-for-electricians/` (internal links only, no new claims).
   - Add a short "What we set up for Auckland electrical businesses" block, from recorded answers only (no new claims): calls, quotes and bookings, the job software it connects to, who approves prices, how urgent calls reach a person, and the first step.
   - Link the two pages to each other, and link to them from `/ai-for-electricians/` with that wording.
   - If the recorded answers don't cover calls and bookings, write a brief for `/seo-interview` instead.
5. **Bring the Simpro page up to the Fergus page (Johan).**
   - **16 Dec: built in PR 269, not merged.** Read in Simpro's own docs. Unlike Fergus, Simpro has webhooks, and its API can create invoices and record payments.
   - `/fergus-automation/` already has what the engines looked for: Fergus's API facts from its own docs (tokens, rate limit, what it can and can't write), and Google's AI Overview cited and recommended it for P3. Keep it. Its title was changed on 7 Dec (PR 170) to target the API query, and that decision stands. Bing's "Fergus has no public API" is Bing's error, not a gap on our page.
   - Perplexity wrote: "sources don't say how deep these integrations go… official API or… Zapier". That still applies to `/simpro-automation/`, which has no API facts. Claude's P3 answer said Simpro API access comes through its partner program or API plan, citing tray.ai, not Simpro.
   - Add a Simpro section in the same shape as the Fergus one, sourced from Simpro's own developer docs: how access is granted, what can be read and written, and what stays manual. Needs a read of Simpro's docs first; don't take tray.ai's word.
6. **Add a key-facts block that matches the comparison-table columns (Ivan signs off the wording).**
   - **17 Dec: Ivan approved the wording (D83); built on branch `claude/key-facts-block`, to merge after the 21 Dec release.** Wording in `docs/content/key-facts-block-draft.md`. ServiceM8 is left out of the draft, because Flow State hasn't built on it (D59).
   - Put it on the home page and `/about/`, with the same four or five lines each time: based in Auckland, works NZ-wide · trades, starting with electrical · connects Fergus, Simpro, ServiceM8, Xero · how pricing works (D06 wording, no figure) · first step is a free 30-minute call.
   - Engines already pull these facts from different pages. They also contradict each other on who founded Flow State: Perplexity named Ivan, and Gemini said "a former electrical apprentice and an Auckland electrical business owner". One block makes the rows consistent.
7. **Publish an honest NZ trade-automation comparison as a blog post (Ivan decides; public claims about competitors).**
   - Vendor roundups get cited (Levy Street, Wisely) and none includes Flow State.
   - Our own version would cover who does what for trades: receptionist products vs custom builds, and job-software integrations. It would use a criteria table and say plainly what each kind of provider is for.
   - D45 allows other companies' published prices in a blog post, each with a `claims` line. Flow State's own price stays out.
   - Only worth it if Ivan is comfortable naming competitors.
8. **Ask the roundup publishers to consider Flow State (Johan drafts; send only on Johan's go-ahead).**
   - Levy Street (`/compare/ai-automation-agencies-nz/`, `/compare/ai-receptionists-nz/`) and Wisely have no submit route, only a contact form.
   - Odds are low, because both are competitors ranking themselves. Do this after 3 and 4.
9. **Merge or differentiate the overlapping trades pages (Johan, PR into `staging`).**
   - **16 Dec: built in PR 270, not merged. No redirect.** The 10 Dec Search Console export lists no queries for any of the three pages. The footer on every page linked "AI for tradies" to the index page while Google shows `/ai-for-electricians/` for "ai for tradies nz"; PR 270 relabels it and gives the index page its own two questions. Expanding `/ai-for-trades-businesses/` still waits on Ivan (`docs/briefs/ai-for-trades-businesses.md`).
   - `/ai-for-tradies-nz/`, `/ai-for-trades-businesses/` and `/ai-consultant-for-trades-nz/` are retrieved together, and one wins.
   - Either give each a distinct question, or redirect two into one. Check Search Console queries per page first.
10. **Partner marketplaces (already in `partner-directories-2026-12.md`; now higher priority).** Claude named its only two NZ Fergus providers from fergus.com marketplace listings and cited a Simpro marketplace app for P2. ServiceM8's AI page was cited by Gemini P2, and fergus.com `/nz/llm-info/` was retrieved by ChatGPT. A Fergus marketplace listing is the clearest single route into Claude's answers. Claude also cited clutch.co and zipleaf.co.nz profiles, which supports the Clutch and GoodFirms listings already in progress.
11. **Community threads (Johan's call).** An r/nzbusiness thread was retrieved for P2. Reply only as a genuine participant with a disclosed affiliation, never as seeding.

## Queries to build pages for

These are the questions behind the pages that win. Several already have a Flow State page that needs the content in actions 4 and 5 rather than a new URL:

| Question pattern | Winning page type | Flow State page |
|---|---|---|
| AI receptionist / answer calls for electricians in Auckland | One page per trade and city | `/ai-receptionist-for-tradies/` + `/ai-automation-auckland/` (action 4) |
| AI automation for tradies NZ | Trade landing page | `/ai-for-tradies-nz/` (action 9) |
| Automate Fergus / Simpro with AI | Integration page + official docs | `/fergus-automation/` (done), `/simpro-automation/` (action 5) |
| AI automation companies / agencies NZ | Roundup or directory | none: agencies.nz (3), Fergus marketplace (10), our own comparison (7) |
| AI quoting for electricians | Use-case page with a worked example | `/guides/ai-quoting-for-electricians/` (retrieved, not cited; add a worked example from the case studies) |

## Still to do

- Gemini P3, in a temporary chat, if Chrome holds up.
- Recheck Brave `site:flowstate.net.nz` a week after action 2.
- Repeat this study after the 21 Dec after run, using the same three prompts, to see whether actions 1 to 4 moved anything.
