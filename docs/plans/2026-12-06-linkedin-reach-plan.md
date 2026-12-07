---
title: LinkedIn reach plan, 14 Dec to end of January
purpose: What the page analytics show, the post queue after the clips run out, and the steps that reach NZ trade owners
read_when: scheduling LinkedIn posts, planning the week, asking Ivan to clear clips
updated: 2026-12-06
audience: [Johan, Ivan]
status: proposed
stability: changing
owner: Johan
supersedes: none
---

## Where it stands (page analytics, read 2026-12-06)

| measure | value | source |
|---|---|---|
| Followers | 25 | Followers tab, range 5 Nov to 4 Dec |
| New followers, last 30 days | 0 | same |
| Followers in New Zealand | 16 of 25 (Auckland 15, Hamilton 1) | follower locations |
| Who the followers are | the 10 newest (all October) are software engineers, AI students and tech staff; none is a trade business | follower list (names not recorded here) |
| Posts live | 7 (li-01 to li-03, clips li-v01, li-v02, li-v16, li-v05) | trackers |
| Scheduled | li-v12 7 Dec, li-04 8 Dec, li-v06 9 Dec, li-v08 10 Dec, li-v17 11 Dec | trackers |
| Impressions and clicks per post | not read: the Content tab and the Page posts list didn't finish loading in Chrome | Johan exports them (Content tab, Export) |

The posts have gone out to an audience that isn't the target. Seven posts in the last 30 days added no followers, so organic reach from the page alone is close to nil. The fix is distribution, not more page posts.

## Reach: what to do, in order

1. **Ivan and Jordan reshare every post from their own profiles, with one line of their own** (D09 names Ivan and Johan; Jordan proposes). Personal posts reach far more people than a page's, and their contacts are trade owners. Owner: Ivan, Jordan; Johan sends them the link the morning it goes live.
2. **Reactions and comments in the first hour** from Ivan, Jordan and Johan.
3. **Follow invites to the right people.** The page's monthly invite credits go to Ivan's and Jordan's NZ trade contacts (electricians, plumbers, builders, wholesalers), not to tech contacts. Owner: Ivan or Jordan, since invites go to their own connections.
4. **Comment on trade posts.** Ten minutes a week as the page or as Ivan on posts by Master Electricians NZ, wholesalers, Fergus and Simpro.
5. **Tag Fergus and Simpro** in posts about them, and clients in their case-study posts, once Ivan agrees to the tag (naming is cleared by D53; a tag also notifies them). Cleared by D69 (Ivan's agreement confirmed by Johan, 2026-12-08). Checked 2026-12-07: Dry Electrical and Leck Electricals have no LinkedIn page to tag.
6. **Link test.** li-05 and li-07 carry the link in the post's last line, as before; li-06 and li-08 put it in the first comment. Compare impressions when Johan exports them.
7. **Measure weekly.** Every Monday: followers, new followers, NZ share, impressions and clicks for last week's posts, and `utm_source=linkedin` visits once site analytics exist. One line in `docs/status.md`.

Goal by 31 January (proposed): 100 followers, most of them NZ trade businesses, and at least one booked call that names LinkedIn.

## Post queue (company page, 7:30 am NZDT)

Texts are in `docs/content/profile-copy-google-linkedin.md` (li-05 to li-13), each with its sources. li-05 to li-08 scheduled on the page 2026-12-07 (Johan's go), checked in LinkedIn's scheduled-posts list. li-12 and li-13 scheduled the same day, and li-09 to li-11 (12, 14 and 19 Jan) too; the scheduled list then showed every weekday from 8 to 21 Dec filled.

| id | date | topic | link |
|---|---|---|---|
| li-05 | Mon 14 Dec | Terry: over 10 hours a week back (D53) | `/case-studies/terry-admin-hours/` |
| li-12 | Tue 15 Dec | What AI shouldn't do in your business (from gbp-07) | `/guides/ai-for-builders-nz/` |
| li-06 | Wed 16 Dec | Automations that break without anyone noticing (post 6) | `/blog/when-automations-break-silently/` |
| li-13 | Thu 17 Dec | Job software or custom AI? Both (from gbp-09) | `/guides/job-software-or-custom-ai/` |
| li-07 | Fri 18 Dec | Dry Electrical: the job view (D53) | `/case-studies/dry-electrical/` |
| li-08 | Mon 21 Dec | Before the break: who knows how your automations work? (post on key-person risk) | `/blog/key-person-risk-in-ai-automations/` |
| | 22 Dec to 11 Jan | No posts: most trade owners are on their break | |
| li-09 | Tue 12 Jan | Leck Electricals: AI every day for quoting (D53) | `/case-studies/leck-electricals/` |
| li-10 | Thu 14 Jan | The business AI plans don't train on your data by default (D51) | `/questions/` |
| li-11 | Tue 19 Jan | Jordan's business: over 35 hours a week back (D54 c) | `/case-studies/35-hours-a-week-back/` |

| li-v03 | Thu 21 Jan | Clip: quotes built from the inbox (D68) | `/ai-quoting-for-electricians/` |
| li-v21 | Tue 26 Jan | Clip: the regulations agent (D68) | `/ai-for-electricians/` |
| li-v20 | Thu 28 Jan | Clip: admin staff don't need to learn AI (D68) | `/services/` |
| li-v13 | Tue 2 Feb | Clip: finding time to start (D68) | `/contact/` |

The four clips were scheduled on the page 2026-12-08 at 7:30 am (Johan's go), checked in LinkedIn's scheduled list. The browser upload takes 10 MB at most, so each went up as a 720x1280 copy just under 10 MB (two-pass H.264, AAC 128k) made from the `flowstate-clips/out/` file; the originals are unchanged. li-v03's on-screen card says "Quoting now takes a tenth of the time" (Jordan's own business, cleared with the clip under D68). After that, two a week: more D68 clips and the client videos from the acquisition plan.

Link comments: li-06 and li-08 say "Link in the comments". LinkedIn can't schedule a comment, so the 8:00 task `linkedin-post-day-ask` adds it as the Flow State page on 16 and 21 Dec ("Read it here:" plus the UTM link; added to the task 2026-12-07). If the run reports it skipped or failed, Johan adds it by hand.

## Held clips (cleared by D68, 2026-12-07)

Proposed four for January, each tied to a live page and with nothing risky left in it:

- li-v03, Talk 11 Quotes built from the inbox (`/ai-quoting-for-electricians/`)
- li-v21, Talk 05 The regulations agent (`/ai-for-electricians/`)
- li-v20, Talk 16 Admin staff don't need to learn AI (`/services/`)
- li-v13, Interview 17 Finding time to start (`/contact/`)

Left out for now: li-v10 (had a "95%" card) and li-v23 (had a "$" card), because both were close to D06; li-v24 (five swears dipped).

Message to Ivan: drafted on request, sent only on Johan's go.
