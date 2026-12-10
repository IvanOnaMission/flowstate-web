---
title: Brief, the six thin pages (issue 190)
purpose: Expand-or-merge call for each page under 300 words, what each needs, and one question pack for Ivan covering all of them
read_when: expanding any of the six pages, or running their interview with /seo-interview
updated: 2026-12-08
audience: [Johan, agents]
status: optional
stability: changing
owner: Johan
supersedes: none
---

Issue 190 (closed). Found by the 7 Dec check (`docs/sweeps/2026-12-07-index-and-similarity-check.md`): six content pages under D30's 300 words.

**Update 2026-12-08:** PR 198 already expanded all six pages past 300 words from settled decisions and Ivan's published answers (industrial guide 391, Leck 381, job-software guide 428, Terry 447, Dry 411, quote-and-lead 490; highest similarity 26%). Every added claim and its source: `docs/plans/2026-12-08-thin-pages.md`. So nothing below is needed to meet D30. What's left is optional: the interview adds specifics only Ivan can give (the industrial guide's new text is general, because nothing in the repo supports an industrial example). The "call" column below was written before PR 198 and is kept as the reason for each question group; the `/quote-and-lead-follow-up/` row is done (PR 198 added four FAQs).

To run it: `/seo-interview docs/briefs/thin-pages-2026-12.md`. Answers go to `docs/interviews/thin-pages-2026-12-answers.md`. New copy only from recorded answers or settled decisions; each change is a site PR into `staging` (D74).

## Recommendation per page

| page | words | Search Console (26 Nov export) | call | why | needs |
|---|---|---|---|---|---|
| `/guides/ai-industrial-electrical-business/` | 114 | 14 impressions, position 7.3 | expand; merge into `/ai-for-electricians/` (301) only if Ivan has no industrial example | It already shows up in search, so there is demand. Today it is four generic cards with no example and no sourced claim behind the industrial angle | Q1 to Q4 |
| `/case-studies/leck-electricals/` | 253 | not in the export (page is new) | expand | A named client page (D53) can't be merged without losing the name. It needs the before, the job and the routine, not more general process text | Q5 to Q8 |
| `/case-studies/terry-admin-hours/` | 270 | new | expand | Carries the one client result allowed on public pages ("over 10 hours a week", D53). The page doesn't say what those hours were | Q9 to Q12 |
| `/case-studies/dry-electrical/` | 271 | new | expand | "Specialised job management" is never explained, so the page reads as generic | Q13 to Q16 |
| `/guides/job-software-or-custom-ai/` | 266 | 14 impressions, position 9.2 | expand, with a new angle | Backlog Q8 (improvement I3): it doesn't rank, and the "which software" part overlaps `/blog/which-job-software-can-you-automate/` and the Fergus and Simpro pages (D30 risk). The missing part is when job software alone is enough and when custom AI is worth adding | Q17 to Q19 |
| `/quote-and-lead-follow-up/` | 284 | ranks #1 for backlog Q11 (`docs/backlog.md`) | expand a little, from settled decisions only; no interview | It ranks first, so change as little as possible. About 40 words more clears 300. One short FAQ from D25 (a) and (e): what it sends without the owner, and when it stops | none |

Not counted: `/case-studies/` (131), `/guides/` (289) and `/contact/` (238) are index or contact pages (7 Dec check).

## Checks before each PR

- `npm run check:posts` for blog posts; for these pages, rerun the 7 Dec similarity method (5-word runs, names removed) against the nearest pages: the three case studies against each other and against `/case-studies/35-hours-a-week-back/`, the job-software guide against `/blog/which-job-software-can-you-automate/`, `/fergus-automation/` and `/simpro-automation/`. Under 50% shared and at least 300 words (D30).
- No prices or percentages (D06). The only client figure allowed is Terry's "over 10 hours a week" (D53); any new figure from the interview needs its own decision row before it goes live (AGENTS.md).
- Client names stay out of docs (D53): the answers file records Ivan's words as typed, but briefs, decisions and status refer to the page, not the name.
- ServiceM8 and AroFlo: say what their APIs allow, never imply a client or build on them (D59 c).

## Proof already settled

- D53: the three client examples and their names on public pages; "over 10 hours a week" for the one-man business.
- D25 (a) drafts approved by default, (c) quotes and invoices drafted in Xero or the job software, (d) every helper tested on real past jobs, (e) enquiry replies within minutes, follow-ups at 3 and 7 days, stop on a reply.
- D14 and D25 (j): any job software; Xero and AroFlo have full API access; Tradify by the browser.
- D59 (a) not only quoting; (c) built for electrical businesses so far, helping a welding company.
- D13 "10+ clients"; D71 "five years" for the electrical company behind Flow State.

## Question pack

Q1. (Industrial guide) Has Flow State built anything for an industrial or commercial electrical business, and what was the job it took off the team?
Q2. (Industrial guide) On an industrial project, which piece of paperwork takes the team the longest: handovers, tenders, progress updates or something else, and roughly how long does it take now?
Q3. (Industrial guide) What does the team still check or decide themselves on industrial work, and why does that stay with a person?
Q4. (Industrial guide) Can the industrial client be named on the page, and can we say what kind of projects they do?
Q5. (Leck Electricals) How did the owner quote before Flow State, and what was the slowest part of it?
Q6. (Leck Electricals) Which job software and accounts was the AI connected to for Leck Electricals?
Q7. (Leck Electricals) Walk us through one quote now: what does the owner give the AI, and what does he check before it goes out?
Q8. (Leck Electricals) Apart from quoting, what else does the owner use it for in a normal day?
Q9. (Terry) What were the 10-plus hours a week Terry used to spend on admin, task by task?
Q10. (Terry) Which helpers were built for Terry, and in what order?
Q11. (Terry) Which job software does Terry use, and how long did it take from the first call until it was saving him time?
Q12. (Terry) What does Terry still do himself, and what would he say changed most for him? (Only his own words, if he has said them.)
Q13. (Dry Electrical) What kind of jobs does Dry Electrical do that make its job management "specialised"?
Q14. (Dry Electrical) Before the automation, how did the team keep track of which jobs were in progress and what came next?
Q15. (Dry Electrical) What does the overview show now, and who looks at it and when?
Q16. (Dry Electrical) Which job software does Dry Electrical run, and what was connected to it?
Q17. (Job software guide) When is a trade business fine with its job software alone, without custom AI?
Q18. (Job software guide) What's the first sign you hear from an owner that the work around their job software needs automating?
Q19. (Job software guide) Is there a job Flow State has been asked to automate that the job software already does well enough, and what did you tell them?

## How we'll check it worked

Each expanded page: at least 300 words and under 50% shared with its nearest pages (D30), indexed on Google and Bing (URL Inspection and Site Explorer after its release). For the two guides with impressions: compare Search Console impressions and position 28 days after release against the 26 Nov export (`docs/data/2026-11/2026-11-26-gsc-pages.csv`: 14 impressions each, positions 7.3 and 9.2). `/quote-and-lead-follow-up/` must keep its #1 for Q11 in the next monthly sweep.
