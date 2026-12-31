---
title: 28 December release, indexing and January follow-ups
purpose: Get the 28 Dec release out, get its pages re-read by Google, Brave and Bing, keep Google posts on schedule, and restart the review requests
read_when: preparing or checking the 28 Dec release, submitting pages, posting gbp-14 to gbp-21, following up with Ivan
updated: 2026-12-24
status: Task 1 approved by Johan and done 24 Dec with the PR that adds this plan; tasks 2 to 6 wait for his go
stability: changing
owner: Johan
---

# 28 December release, indexing and January follow-ups

**Goal:** everything on `staging` is live on Monday 28 Dec, search engines have been sent the new versions, and the Google posts and review requests keep moving.

**Follows:** step 2 of `docs/plans/2026-12-23-visibility-improvement-plan.md` (on `staging`). Its steps 3 to 5 (page edits, directories, Ivan's decisions) are not covered here.

All times are NZ time. "Claude" means a session working on Johan's go.

## What the 24 Dec check found

1. **Before Task 1, the release would have failed.** PR 303 (two Ivan posts) went straight into `main`. It conflicts with `staging` in `docs/status.md` and `src/lib/page-dates.ts`. PRs 305 and 307 merge cleanly but don't fix this. Task 1 does.
2. **Bing is at 14 of 24 pages, not 5.** That is the 23 Dec reading; 5 was 17 Dec.
3. **One page on the Bing list is gone.** `/blog/chatgpt-privacy-act-nz-tradies/` returns 404 because Ivan took it down. Don't resubmit it.
4. **Four Google posts come before gbp-18.** gbp-14 (23 Dec) and gbp-15 (24 Dec) are not logged as posted; gbp-16 is due 28 Dec and gbp-17 on 30 Dec.
5. **28 Dec and 4 Jan are public holidays** (Boxing Day and 2 January, both observed). The release and Google posts run anyway, but messages to Ivan wait until Tuesday 5 Jan.

## Rules for every task

- Nothing is merged, posted, sent or submitted without Johan's go in that session. Slack messages are shown to him first.
- PRs go into `staging`. Until the release is out, nothing merges into `main` directly, or the conflict can come back. That includes PR 291, which targets `main`.
- Johan presses Request indexing and submits Brave's form himself. Claude prepares the lists and logs results.

## Task 1. Make the release mergeable (by Sunday 27 Dec, evening)

Owner: Claude, after Johan's go to merge.

- [x] Merge PR 305 into `staging`, then PR 307.
- [x] Branch `claude/sync-main-into-staging` from the updated `origin/staging` and run `git merge origin/main`.
- [x] Resolve `src/lib/page-dates.ts`: keep `/simpro-automation/` with `modified: "2026-12-16"` (the staging side) and keep both new post lines from `main`: `/blog/getting-your-trade-team-on-top-of-ai/` and `/blog/safety-records-database-your-team-can-search/`.
- [x] Resolve `docs/status.md`: keep every dated entry, newest first (24, 23, 22, 21 Dec).
- [x] Add this plan and its line in `docs/status.md` to the same branch.
- [x] Run `npm run check:posts`, `npm test` and `npm run build`. All pass.
- [x] Open the PR into `staging`. On its preview, both new Ivan posts return 200 and show "Co-founder" in the byline.
- [x] Merge with **a merge commit, not squash**. A squash drops the link to `main`, and the release conflicts again.
- [x] Prove it: `git fetch origin; git merge-tree --write-tree origin/main origin/staging` exits 0 with no `CONFLICT` line.

Not needed for the release: PR 296 (LinkedIn metrics) conflicts with `staging` in `docs/status.md`. It can wait.

## Task 2. Confirm the release (Monday 28 Dec)

Owner: Claude. The run is due at 9:17, with a backup at 12:17. GitHub has started runs hours late before.

- [ ] Before the release, save the visible text and links of every sitemap page on production.
- [ ] After it, check that `/ai-automation-auckland/` contains "line up bookings for trade businesses", `/sitemap.xml` lists `/ai-makeover/`, and both new Ivan posts still return 200.
- [ ] Compare production with the saved copy. That gives the final changed-page list for Task 3.
- [ ] If neither run has released by 13:00, look for an issue titled "Weekly release failed", fix the cause, and run Actions > Weekly release by hand on Johan's go.

## Task 3. Send the changed pages out (28 to 29 Dec, only once Task 2 passes)

The comparison on 24 Dec shows 47 of 59 pages changing. Many change only in a byline, a date or related links. Task 2 confirms the list.

**Google (Johan).** Google limits Request indexing per day, so start with the pages whose content changed most. The sitemap covers the rest.

| day | pages |
|---|---|
| 28 Dec | `/`, `/ai-automation-auckland/`, `/ai-receptionist-for-tradies/`, `/simpro-automation/`, `/about/`, `/services/`, `/guides/ai-quoting-for-electricians/`, `/ai-quoting-for-electricians/`, `/ai-for-tradies-nz/`, `/ai-makeover/` |
| 29 Dec | `/questions/`, `/ai-for-electricians/`, the four `/case-studies/` stories, and the two new Ivan posts if URL Inspection shows them as not indexed |

- [ ] Resubmit `sitemap.xml` in Search Console, then request indexing for each page above.

**Bing (Claude in Johan's Chrome, on his go).**

- [ ] Run `node scripts/submit-indexnow.mjs` from an up-to-date `main`. Expect HTTP 200 or 202.
- [ ] Inspect these nine again, then resubmit those still missing, in this order: `/ai-receptionist-for-tradies/`, `/questions/`, `/ai-for-trades-businesses/` (Bing wrongly holds it as a redirect), `/blog/ai-receptionist-when-it-gets-it-wrong/`, `/blog/ai-running-a-trade-business-office/`, `/blog/simpro-lightning-built-in-or-connected/`, `/ai-for-a-first-admin-hire/`, `/ai-for-a-growing-office/`, `/ai-for-five-plus-admin/`.

**Brave (Johan, or Jordan if he offers; he sent all 58 pages on 23 Dec).**

- [ ] At search.brave.com/submit-url, submit one address at a time and wait for "Success". Do the 28 Dec Google pages first, then the rest of the changed list.

**Log it (Claude).**

- [ ] Record each page and result in `docs/sweeps/2026-12-28-release-and-index-checks.md`, plus one line in `docs/status.md`.

## Task 4. Google profile posts, scheduled in two-week batches

From 24 Dec (Johan), posts are scheduled two weeks at a time with the "Schedule this post" switch in Google's post form, not posted one by one on the day. Johan gives one go per batch, after seeing every text, date, photo and link together. Copy is in `docs/content/gbp-posts-2026-12.md` and `docs/content/gbp-posts-2027-01.md`.

| batch | set up by | posts and dates |
|---|---|---|
| 1 | Sun 27 Dec | gbp-14 (post at once), gbp-15 (27 Dec), gbp-16 (28 Dec, after 13:00 so the release is out), gbp-17 (30 Dec), gbp-18 (4 Jan, Jordan's text), gbp-19 (6 Jan), gbp-20 (8 Jan) |
| 2 | Sun 10 Jan | gbp-21 (11 Jan) and gbp-22 to gbp-26 (13 to 22 Jan, Mon/Wed/Fri). These five aren't written yet; draft by 8 Jan |

Then every two weeks, on the Sunday before the next batch starts.

- [ ] Before each batch: every linked page returns 200, and the profile's post list shows none of the posts already up. Use a different photo for gbp-16 than for gbp-15.
- [ ] Schedule the batch. On 24 Dec the form froze repeatedly under Claude in Chrome; if it does so again, Claude prepares one paste sheet and Johan schedules by hand.
- [ ] Check the list shows each post with its date, then log the batch in `docs/status.md`.
- [ ] If the 28 Dec release is late, move gbp-16 until the new Auckland page is live.

## Task 5. Messages

**Jordan (28 Dec, after Task 2).** Send the saved reply, updated to say PR 268 is live. A reminder is already set for that day.

**Ivan (Tuesday 5 Jan).** Check his DM first in case he has answered. Draft:

> Hi Ivan, happy new year. Have you had a chance to text our clients for a Google review? We're on 3, and more would help us show up on Google and Maps.
>
> If not, could you send it this week or next, once they're back at work? The text to use is in my 17 December message. Please ask every finished client who hasn't reviewed us yet.
>
> Let me know when they've gone out and I'll send you the next bit, a short message for Terry, Dry Electrical and Leck Electricals.

**The three clients (through Ivan).** About a week after he confirms the review texts went out, so mid-January at the earliest. Ask each to link to their story on our site. Never both asks in one message.

## Task 6. Recheck Bing and close (Monday 11 Jan)

Owner: Claude. The monthly sweep on 5 Jan gives an early reading.

- [ ] Inspect the tracked pages in Bing Webmaster Tools. There are now 23, since one was taken down. Target: 20 indexed (14 on 23 Dec).
- [ ] If it is under 20, list the missing pages and check each has links from pages Bing already indexes. Don't just submit them a third time.
- [ ] Log the result, and mark this plan done or list what is left.

## Done when

- The 28 Dec release is live, and its changed pages have been sent to Google, Bing and Brave with results logged.
- Batches 1 and 2 of the Google posts are scheduled.
- Ivan has answered about reviews, and the client link request has gone out or has a date.
- The 11 Jan Bing reading is logged.
