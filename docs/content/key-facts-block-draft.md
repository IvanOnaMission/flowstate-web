---
title: Key facts block
purpose: Wording of the facts block on the home page and /about/, with the source of each line and Ivan's answers
read_when: changing the key-facts block, or aligning the facts on the site, Google profile and listings
updated: 2026-12-17
audience: [Ivan, Johan, agents]
status: approved by Ivan 2026-12-17 (D83 to D85); built, goes live with its PR
stability: changing
owner: Johan
supersedes: none
---

Ranked action 6 in `docs/research/ai-answer-sources-2026-12.md`. AI assistants build comparison tables from facts they find on different pages. The same five lines in both places give them one version to copy.

## Wording

The live copy is `keyFacts` in `src/lib/site.ts`; change it there, then here.

| label | text | source |
|---|---|---|
| Where | Based in Auckland. Works with trade businesses across New Zealand. | live on `/about/`; D28 (service area) |
| Who for | Trade businesses, mostly electrical so far. | D05, D59(c) |
| Works with | Any job management software, most often Fergus and Simpro. Also Xero, plus the email, files and calendar you already use. | D83, D14, D25, D54(b) |
| Pricing | Priced by the size of the business and the scope, from what the problem is costing you. | D06, D70 |
| First step | A free call, about 30 minutes. | D38 |

## Changed from the action list

The action list named ServiceM8 under "Connects". It is left out here: Flow State hasn't built on ServiceM8 yet, and pages must not imply it has (D59). "Any job management software" is allowed (D14) and was added on Ivan's answer (D83).

## Questions for Ivan, all answered 2026-12-17

Answers: 1, yes. 2, yes, with Fergus and Simpro most often (D83). 3, both Ivan and Jordan, as co-founders (D84). 4, 24/7, and the site changes to match Google (D85).

1. Are these five lines right, word for word?
2. Should "Connects" also say Flow State can work with any job management software?
3. Who should the site say founded Flow State? Perplexity named Ivan. Gemini described a former electrical apprentice and an Auckland electrical business owner. `/about/` says Ivan is the founder and Jordan is a partner, while D48 calls Jordan a co-founder.
4. Which opening hours are right? The Google profile and the listings copy say 24 hours, 7 days (D28). `/about/` and the site's schema (`src/app/layout.tsx`) say Mon to Fri, 9am to 5pm. Search engines compare these, so they should match.

## Where it goes

- `/about/`: add the lines to the existing "Flow State facts" list, above "Trading name".
- Home page: one compact list above the final call section. Keep the wording identical to `/about/`, from one shared constant in `src/lib/site.ts`.
- His answers are recorded as D83 to D85 in `docs/decisions.md`.
