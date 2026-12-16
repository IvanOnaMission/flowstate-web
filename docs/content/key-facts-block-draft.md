---
title: Key facts block, draft for Ivan
purpose: Draft wording for a short facts block on the home page and /about/, with the source of each line and the questions only Ivan can answer
read_when: adding the key-facts block, or aligning the facts on the site, Google profile and listings
updated: 2026-12-16
audience: [Ivan, Johan, agents]
status: draft, not on the site; waits for Ivan's sign-off on the wording
stability: changing
owner: Johan
supersedes: none
---

Ranked action 6 in `docs/research/ai-answer-sources-2026-12.md`. AI assistants build comparison tables from facts they find on different pages. The same five lines in both places give them one version to copy.

## Draft wording

| label | text | source |
|---|---|---|
| Where | Based in Auckland. Works with trade businesses across New Zealand. | live on `/about/`; D28 (service area) |
| Who for | Trade businesses, mostly electrical so far. | D05, D59(c) |
| Connects | Fergus, Simpro and Xero, plus the email, files and calendar you already use. | D14, D25, D54(b) |
| Pricing | Priced by the size of the business and the scope, from what the problem is costing you. | D06, D70 |
| First step | A free call, about 30 minutes. | D38 |

## Changed from the action list

The action list named ServiceM8 under "Connects". It is left out here: Flow State hasn't built on ServiceM8 yet, and pages must not imply it has (D59). "Can work with any job management software" is allowed (D14) and can be added if Ivan wants it.

## Questions for Ivan

1. Are these five lines right, word for word?
2. Should "Connects" also say Flow State can work with any job management software?
3. Who should the site say founded Flow State? Perplexity named Ivan. Gemini described a former electrical apprentice and an Auckland electrical business owner. `/about/` says Ivan is the founder and Jordan is a partner, while D48 calls Jordan a co-founder.
4. Which opening hours are right? The Google profile and the listings copy say 24 hours, 7 days (D28). `/about/` and the site's schema (`src/app/layout.tsx`) say Mon to Fri, 9am to 5pm. Search engines compare these, so they should match.

## When Ivan says yes

- `/about/`: add the lines to the existing "Flow State facts" list, above "Trading name".
- Home page: one compact list above the final call section. Keep the wording identical to `/about/`, from one shared constant in `src/lib/site.ts`.
- Record his answer in `docs/decisions.md` first (propose).
