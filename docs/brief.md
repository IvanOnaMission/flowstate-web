---
title: Brief
purpose: The problem, the people and the requirements of the SEO and AI-visibility work
read_when: scoping new work
updated: 2026-12-12
audience: [Ivan, Johan, Jordan, agents]
status: active
stability: stable
owner: Johan
supersedes: none
---

## Problem

NZ trade business owners now ask search engines and AI assistants (ChatGPT, Gemini, Google AI Overviews, Perplexity, Claude, Bing) who can automate their admin. In the baseline (week of 2026-11-23), Flow State was named in 0 of 360 checks; Gemini mentioned the name 4 times with no link or detail (D23). Three baseline competitors have Auckland pages; Flow State had none.

## Goal

Search engines and AI assistants name Flow State, with a link or a correct description, when tradies ask about AI automation, quoting, follow-up, job software (Fergus, Simpro) or Auckland. Measured by repeating the baseline exactly (`docs/baseline/protocol.md`) against the threshold in D17.

## People

See "People and decision rights" in `AGENTS.md`. In short: Ivan (owner) decides scope, pricing, naming, targeting, budget and public claims; Johan (builder) runs the work and decides site PRs, repo docs, content, publishing and measurement (D03, D22); Jordan (advisor) proposes (D07) and writes blog posts under his own name.

## Audience

Owners of NZ trade businesses, electricians first, then nearby trades (D05), who use or are choosing job management software. No page claims clients in a trade Flow State hasn't built for (D52).

## Requirements

1. Every page answers a real question with something only Flow State can say, in Ivan's or Jordan's words, each claim traced to a row in `docs/decisions.md`.
2. No prices or percentages on public pages (D06), except as D45 allows in blog posts.
3. At most 4 new pages a week (Monday to Sunday, each counted in the week it went live), each passing the similarity check (D30, D80).
4. Pages are indexed on Google and Bing, listed in the sitemap and `llms.txt`, and linked from live pages.
5. External profiles (Google Business Profile, LinkedIn, third-party listings) match the site and the brand name "Flow State" (D43).
6. Changes ship through PRs into `staging`, released weekly (D47).
7. Nothing is sent or posted to anyone without Johan's go-ahead.

## Outside this brief

Decided by Ivan, not by this work: paid tools (D11), pricing, scope and targeting (see "People and decision rights" in `AGENTS.md`). Ivan sets scope; this brief records what he has decided so far (D05, D06, D52, D56).
