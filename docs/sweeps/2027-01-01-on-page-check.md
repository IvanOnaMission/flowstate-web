---
title: On-page check, 1 January 2027
purpose: What a check of all 59 pages and a fresh Search Console reading showed, what was changed, and what was left alone
read_when: changing titles or internal links, running the January sweep, deciding the overlapping trades pages
updated: 2027-01-01
audience: [Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Checked the built site (59 sitemap pages) and read Search Console in Johan's Chrome. Data: `docs/data/2027-01/2027-01-01-gsc.md`.

## Changed, in PRs for Johan to read

- **Related posts (PR 347).** Every post linked to the same four newest posts, so older ones had as few as 3 pages linking to them. Each now links to three posts on its own subject, then the newest. The lowest count is now 5.
- **Services title (PR 348).** From "Services" to "AI automation services for NZ trades". Average position 31.8, so the rule protecting titles at position 1 to 20 doesn't apply.
- **Job software guide.** Its title, "Your job management software runs the job. There's still manual work around it.", never asks the question people type, and the page won nothing on Q8. Average position is 15, so the title rule protects it, but on 4 impressions in 28 days. Johan approved an exception on 1 January: the browser title becomes "Job software or custom AI for your trade business?". The H1 and the address stay the same.

## Search Console, 3 to 30 December

29 clicks, 2,170 impressions, average position 16.9. The reading for 11 November to 8 December was 41 clicks, 639 impressions, position 15.6. So Google shows the site more than three times as often, and clicks went down. The two periods overlap by six days, and December includes the holidays.

Impressions are spread over pages that don't bring buyers yet: the value calculator (229) and the removed Privacy Act post (162, now redirected). The searches buyers would use still sit at position 46 to 79: "ai receptionist for tradies" (30 impressions, 56.7), "simpro ai integration" (25, 56.2), "business automation auckland" (23, 76.0), "ai automation auckland" (22, 46.5).

## Bing's missing pages

No technical fault found. The receptionist page passes Bing's live test, returns 200, allows indexing and has the right canonical. What was weak was linking, which PR 347 improves for the receptionist mistakes post (4 pages to 7).

## Left alone

- **Trades page and consultant page.** They still overlap. `/ai-consultant-for-trades-nz/` gets 45 impressions, mostly for searches that aren't ours (Airtable, Wairarapa). `/ai-for-trades-businesses/` gets 10. Decide after the NZ run.
- **Copies on netlify.app.** The production and staging addresses there return the same pages. Their canonical tags point to flowstate.net.nz, so nothing was changed.
