---
title: Thin pages, expanded from sourced material (issue 190)
purpose: What was added to each of the six pages under 300 words, where every added claim comes from, and the question packs for what Ivan alone can supply
read_when: reviewing the thin-page PR, running `/seo-interview` for these pages, or re-checking a claim on one of them
updated: 2026-12-08
audience: [Johan, Ivan, agents]
status: proposed
stability: changing
owner: Johan
supersedes: none
---

Outcome: all six pages now clear 300 words on the sweep's own measure, using only material already settled in `docs/decisions.md` or recorded in Ivan's answers. Nothing was published or merged; the change sits on branch `claude/thin-pages-2026-12` for a PR into `staging`. Titles, H1s, URLs, the existing schema and the pages' existing sentences are untouched; `/quote-and-lead-follow-up/`'s FAQPage schema gains the four new questions, because AnswerPage builds it from the page's sections, which matters most for the two guides that already rank (Search Console, 26 Nov: the industrial guide at position 7.3 and the job-software guide at 9.2, `docs/data/2026-11/2026-11-26-gsc-pages.csv`).

## Method

- **Word count.** Text of each page's `<main>` in the built HTML (`.next/server/app/<page>.html`), tags and scripts stripped, split on whitespace. This is the sweep's method (`docs/sweeps/2026-12-07-index-and-similarity-check.md`, "Similarity and word count (method)"). On the unchanged staging build it gives 113, 255, 263, 271, 274 and 289, within a few words of the sweep's figures, so the method matches.
- **"Before" and "after" both include shared chrome** (the "Case study" label, the "AI for NZ electricians" and "Business Essentials" links, the call button and its promise line, the "More answers" list, the byline). The sweep said its figure is therefore higher than own words. That chrome is about 20 to 40 words per page, so own words are roughly 30 fewer than the figures below. Every page clears 300 on own words as well, with the smallest about 340 (Leck).
- **Similarity.** The `scripts/check-posts.mts` method (names removed, five-word runs, shared runs over the smaller page's runs), run over all 52 built pages with `main`. Highest pair on the site is still 47% (`/ai-for-tradies-nz/` and `/case-studies/`). The worst pair for each of the six pages is in the table.

| page | before | after | worst similarity (after) |
|---|---|---|---|
| `/guides/ai-industrial-electrical-business/` | 113 (sweep 114) | 391 | 13% with `/guides/job-software-or-custom-ai/` |
| `/case-studies/leck-electricals/` | 255 (253) | 381 | 14% with `/case-studies/terry-admin-hours/` |
| `/guides/job-software-or-custom-ai/` | 263 (266) | 428 | 15% with `/questions/` |
| `/case-studies/terry-admin-hours/` | 271 (270) | 447 | 14% with `/case-studies/leck-electricals/` |
| `/case-studies/dry-electrical/` | 274 (271) | 411 | 11% with `/questions/` |
| `/quote-and-lead-follow-up/` | 289 (284) | 490 | 26% or less with `/questions/` (26% measured before the last cut) |

## What was added, and the source of each claim

"Q" numbers are `docs/content/answers-batch-1.md`; D36 allows Q1, Q2, Q4 to Q14, Q18 and Q19 as published wording, and D25 lists the claims from them. Each page's file has a comment at the added block naming these sources. Source lines for Ivan's 30 Nov messages are in `docs/interviews/ivan-answers-2026-11-30.md` (lines 26 to 41; the client examples are line 39) and `docs/interviews/ivan-answers-2026-11-30-followup.md` (answers, lines 23 to 32).

### 1. `/guides/ai-industrial-electrical-business/` (113 to 391)

Four existing cards stay. New H2 sections:

| added claim | source |
|---|---|
| The AI drafts and organises; by default, written items are drafts the owner approves before they go anywhere | D25 (a) (Q6, Q7, Q9, Q14) |
| Anything it can't price is marked CHECK instead of guessed | D25 (b) (Q6, Q14) |
| Signing off compliance paperwork stays with a person | D25 (m) (Q9) |
| "It does not make technical decisions" | Restates the page's own description ("your team ... keeps control of technical decisions") and D25 (m); not a new fact |
| Works best on repeatable work; big tender-style jobs still need judgement | Q6 (D36); already used in `docs/content/profile-copy-google-linkedin.md` line 126 |
| Builds on the software you already use; the system runs on your own accounts, so you own it | Q17 trimmed (D25 q); D39 |
| Connects emails, calendar and business knowledge so the AI has the context of the whole business | D54 (b) |
| 30-minute call to work out what the business needs most and its priorities, then picks the AI that suits | Q18, Q19; D54 (a) |
| Foundation in 2 to 3 days: accounts in your name, job software and Xero connected, AI brain of prices, rules and processes | D15; D25 (p) |
| Helpers built one at a time, each tested on real past jobs before it goes live | D25 (d), (p); Q18 |
| Needs price list, past quotes and invoices, access to job software and Xero, which you log into yourself | D25 (p); Q19 |
| "So far Flow State has built for electrical businesses" | D59 (c) (follow-up file, answer 3) |

What it does not say: that Flow State has built for an industrial client or has any industrial result. Nothing in the repo supports that, and D59 (c) only says "electrical businesses". Honest limit: the new sections are sourced but general. They answer what an industrial owner would ask (what stays with us, will it replace our software, how does it start), but not the industrial specifics, so see the question pack below.

### 2. `/case-studies/leck-electricals/` (255 to 381)

Three paragraphs added after the outcome list, framed as "how Flow State builds quoting", not as facts about Leck's own quotes.

| added claim | source |
|---|---|
| Quote drafted in Xero or the job software from the price list and job notes; supplier pricing can be pulled in; PDF quote pack from a proposal template | D25 (c) (Q6) |
| Anything it can't price is marked CHECK instead of a made-up number | D25 (b) |
| Works best on repeatable jobs; tender-style jobs need a person's judgement; Flow State's AI does not price jobs on its own | Q6; Q9 (D25 m) |
| Quoting is where Leck uses AI most, but Flow State's AI can help with all areas of a trade business, from marketing to client management, admin and retention | D53 (existing claim, "most notably for quoting", 30 Nov file); D59 (a) |

### 3. `/guides/job-software-or-custom-ai/` (263 to 428)

Two H2 sections added after the existing two answers (before the buttons). The existing FAQ schema is unchanged.

| added claim | source |
|---|---|
| The AI inside a job management program works inside that program; Flow State's setup gives the AI the context of the whole business (software, emails, job software, calendar, quoting platform, business knowledge), like an employee who understands everything | D54 (b), worded as how the setup differs, not a ranking of other products |
| Job software on its own only adds so much value; it shows most when connected to everything else, including a company brain that holds how the business runs | Q10 (D36), last two sentences |
| No need to replace the job software; the system runs on your own accounts so you own it | Q17 trimmed (D25 q); D39; D14 |
| Once the build starts, needs price list, past quotes and invoices, and access to job software and Xero, which you log into yourself | D25 (p); Q19 |

### 4. `/case-studies/terry-admin-hours/` (271 to 447)

| added claim | source |
|---|---|
| In a one-man business the admin comes on top of days on the tools; Flow State helped Terry save admin time; the result was over 10 hours a week back | D53 ("saving admin after days on the tools", "over 10 hours a week"); Ivan, 30 Nov, `ivan-answers-2026-11-30.md` line 39 |
| Before building, Flow State works out what the saved time is worth: hours saved a week times hourly rate times 52 | Q2; D25 (l) |
| How quickly the build pays for itself depends on what the owner does with the hours (growth work pays back faster, other admin takes much longer) | Q1 and Q2 (D36) |
| Starts with the one or two jobs that eat the most time, not everything at once | Q3; D25 (q) |
| For most trade businesses the starting point is one of: new leads, pricing quotes faster, landing more jobs, speeding up admin, answering emails, everything on one screen | Q9 (D36) |
| Not only for quoting; helps with all areas of a trade business | D59 (a) |

The page names the client "Terry", as it already did (D53 allows naming). No new fact about what Terry's admin was or what was built is claimed.

### 5. `/case-studies/dry-electrical/` (274 to 411)

| added claim | source |
|---|---|
| Flow State works out what a business needs most and its priorities, then picks the AI that suits it | D54 (a) |
| The setup gives the AI the context of the whole business, like an employee who understands everything, not one who only works inside the job software | D54 (b) |
| Can work with any job management software; direct where there is full API access, through the browser where there isn't (fiddlier, can break when screens change) | D14; Q12 (D25 j) |

The page does not say which job software Dry Electrical uses (not in the repo), and its added paragraphs open "In general" so they read as how Flow State works, not as Dry's build.

### 6. `/quote-and-lead-follow-up/` (289 to 490)

Four Q&A sections added to the existing two (the page's heading structure comes from `AnswerPage`).

| added claim | source |
|---|---|
| Voice profile built from meetings, emails and texts; tone changes with who you reply to; you set words and symbols to use or avoid; goes out from your own email or phone, signed by you | Q13 (D36); D25 (g) |
| AI can answer and take details; you or the office call back and book; it doesn't book straight into the diary because customers don't trust that yet and you lose control of it | Q5 (D36); D25 (k) |
| Not only quotes and leads: all areas of a trade business; can chase overdue invoices | D59 (a), (b) |
| Anything unsure is marked CHECK rather than guessed; every helper tested on real past jobs before it goes live | D25 (b), (d) (Q6, Q14) |

Deliberately left out: "a person checks every draft for the first month", the cheat sheet and 30 days of support (D50, not standard), training sessions (D41), any hosting region (D40), and Q4's receptionist limit line (D16).

## Merge or keep

No merges are recommended or implemented now.

- **Both guides rank** (positions 7.3 and 9.2). A merge with a 301 would move a ranking page, and the expanded pages now pass D30, so there is no gain in doing it. If the industrial guide is still the thinnest page on substance after Ivan answers the pack below, the one candidate worth reconsidering is folding it into `/ai-for-electricians/` with a 301, which would be Johan's and Ivan's call because it changes a ranking URL.
- **The three case studies** are thin by nature (Ivan gave one or two sentences per client). Keep them as separate pages: each is a named client example (D53) that `/case-studies/` and `/ai-for-tradies-nz/` link to, and the search-visible value of a case study is that it is specific. They become properly strong only with the answers in the packs below.
- **`/quote-and-lead-follow-up/`** is the 26% similarity with `/questions/` (which carries Q7 and Q8 as short answers). That is well under 50%, so no action; if a later check shows it climbing, the fix is rewording here, not a merge.

## Question packs for Ivan

For `/seo-interview`. Each asks for something only Flow State can say. These are optional upgrades: the pages already pass D30. They would turn general sections into specific ones. Anything Ivan allows to be public needs a settled row in `decisions.md` first (D36 covers only batch 1).

### `/guides/ai-industrial-electrical-business/`

- Q1. Which industrial or commercial electrical businesses, if any, has Flow State helped or spoken with, and what was the job?
- Q2. Which of the four things on this page (project updates, handovers and invoicing, tender preparation, business knowledge) has Flow State actually built for a client, and which are still ideas?
- Q3. Take one project handover from start to finish. What goes in the pack, who builds it today, and where does it get held up?
- Q4. When an estimator prepares a tender, which documents or information take the longest to gather, and what would you want flagged for them?
- Q5. What do you tell an industrial business owner who asks whether the AI can see their site photos, test results and project records, and where do those live?
- Q6. What would an industrial owner worry about that a domestic or small commercial owner wouldn't?
- Q7. How long did the first handover or tender helper take to build and test on past jobs, and what did "tested" mean in practice?

### `/case-studies/leck-electricals/`

- Q1. What was the first thing the owner wanted from the foundation, and what changed in how he quotes since?
- Q2. Walk through one real quote from the job notes to the approved draft. What did he check or change?
- Q3. What did the AI get wrong or mark CHECK early on, and what did you change?
- Q4. Besides quoting, what else does he use it for in a normal week?
- Q5. How long between the foundation going in and him using it daily?
- Q6. What would you tell another owner about what to have ready before starting?

### `/case-studies/terry-admin-hours/`

- Q1. What were the main admin jobs eating Terry's time before, in his words?
- Q2. Which helper did you build first, and which of his hours did it return?
- Q3. How was "over 10 hours a week" worked out: his own estimate, or a before and after comparison, and over how long?
- Q4. What does he do with the time now?
- Q5. What did he have to supply to get started, and how long did the build take?
- Q6. What did he not hand over, and why?

### `/case-studies/dry-electrical/`

- Q1. What kind of specialised jobs does Dry Electrical do, and what made them hard to track?
- Q2. Which job software does Dry Electrical use, and may we say so?
- Q3. What did the manual admin look like before: who chased what, and how often?
- Q4. What does the job overview show today, and where does it live (screen, email, message)?
- Q5. How did the team react, and what decisions still come back to a person?
- Q6. How long did the build take from first call to the overview being in use?

### Pages with no pack

`/guides/job-software-or-custom-ai/` and `/quote-and-lead-follow-up/` are answered well from batch 1 and need nothing more from Ivan for D30.

## Unsure, for Johan

- **Overlap of wording with settled answers.** Several lines are Ivan's batch 1 wording lightly trimmed, as D36 allows.
- **Terry and "days on the tools".** Ivan's sentence (line 39) reads "...save over 10 hours per week in admin here. After coming home from being on the tools all day, we've helped [x] automate specialized job management...". The "tools all day" clause sits next to the Dry Electrical example grammatically, though D53 applies it to the one-man business. The Terry page now says only "In a one-man business the admin comes on top of days on the tools", which is D53's wording; confirm with Ivan if it matters (Q1 of the Terry pack asks for it in his words).
- **Industrial guide.** The new sections are sourced but not industrial-specific; the pack's Q1 and Q2 decide whether the page should name an industrial result or be folded into `/ai-for-electricians/`.
- **Checks.** `npm run build` and `npm run check:posts` pass; ESLint on the changed folders is clean, but the repo-wide `npm run lint` already fails on files I didn't touch (19 errors, for example `supabase/functions/meta-sync/index.ts`).

## Changes after the independent review (2026-12-08)

An independent claims check (build, `check:posts`, tests and a source trace of every added sentence) asked for these changes, all applied. They replace any row above that says otherwise:

- Terry: "The build has to pay for itself from that number" cut (no source); the line now ends as Q2 does, "so you know what it's worth going in". "Can chase overdue invoices" cut from this client page, because the page's lede says the owner does the chasing and D59 (b) is a capability only, not a claim about a client.
- Dry Electrical: the Simpro status sentence cut (it read as if Dry uses Simpro, which the repo doesn't say); the "what Flow State needs" sentence cut as repeated filler.
- Leck: "the owner's price list" now "the business's own price list" (the paragraph is general, not about Leck); the "what Flow State needs" sentence cut as repeated filler.
- Job-software guide: "To get started, Flow State needs…" now "Once the build starts…" (Q19: starting needs only the call).
- Industrial guide: "the job software and Xero you already use" now "the software you already use" (Q17); the "Start with whatever takes the most time" heading's spacing class restored to `mt-10` (unchanged from staging).
- Second review: Terry's payback line now reads "How quickly the build pays for itself depends on…" (Q2's wording; the earlier cut left "it does" with nothing to refer to). Leck: "tender-style jobs still need a person's judgement" (not Leck's owner, and no source says Leck does tenders); its code comment now names Q9, D25 (m) and D53. Quote page: the "To set it up, Flow State needs…" line cut (Q19 timing, off-question, third copy). Dry: the added paragraph opens "In general," so it doesn't read as Dry's own build. Results table above updated to the final build.
- Third review: the industrial guide's draft line now opens "By default," (D25 (a) and Q7: follow-ups can be switched to send on their own); the Outcome note now says the quote page's FAQPage schema gains its four new questions.
