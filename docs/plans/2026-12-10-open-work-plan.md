---
title: Open work, 10 Dec to 21 Dec
purpose: Every open item (issues 188, 189, 193, 196, PRs 166 and 168, the TradeFlow reply, the 10 Dec posts) with its owner, next step and date, and what was done on 10 Dec
read_when: planning the week to 21 Dec, picking up any open issue, before merging PR 166 or 168
updated: 2026-12-10
audience: [Johan, Ivan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

Outcome on 10 Dec: PR 204 (TradeFlow status) merged into `staging`. PRs 166 and 168 reviewed (findings below, nothing changed on either). Drafts written, nothing sent: the workbook email sequence (`docs/content/workbook-email-sequence-draft.md`), the TradeFlow reply and the Fergus follow-up with the issue 196 checklist (`docs/listings/outreach-drafts-2026-12-10.md`). The 14 and 21 Dec scheduled tasks were checked against main.

## The goal these serve

The 21 Dec "after" run (D17: Flow State named in at least 30 of 360 checks on at least 3 of 6 engines). Anything that gets pages indexed or third-party mentions before then counts; the ad funnel (166, 168) is a sales channel and doesn't affect D17.

## Items, in order of date

| # | item | owner | next step | when | blocked on |
|---|---|---|---|---|---|
| 1 | Indexing for the two 10 Dec posts (`/blog/learn-ai-with-no-coding-background/`, `/blog/what-ai-really-costs-a-month/`, D76) | Johan, with the agent | SOP step 7: resubmit the sitemap in Google and Bing, press Request indexing for both in Google. Both return 200 and are in the sitemap (checked 10 Dec); nothing records step 7 as done | 11 Dec, with the 10:00 post-2 inspection task | Johan's logins |
| 2 | TradeFlow reply | Johan | Personalise and send the draft in `outreach-drafts-2026-12-10.md` from his Gmail, in the 2 Dec thread; log it in the pitch log | this week | nothing |
| 3 | Fergus training (issue 196) | Johan | Log in to PartnerStack, accept the terms (D26), do the training, then send the follow-up in the drafts file. Checklist there | this week, so the reply can land before the break | Johan's login |
| 4 | PRs 166 and 168, workbook email (issue 193) | Ivan | See "PR 166 and 168" below; Slack message to Ivan drafted below, not sent | Ivan's call; the ad doesn't affect D17 | Ivan |
| 5 | 14 Dec release checks (issue 188) | scheduled task | Runs 14 Dec 10:30. Its prompt needs the fixes under "Scheduled tasks" | 14 Dec | prompt fix (Johan's go) |
| 6 | 21 Dec after-run (issue 189) | scheduled task, with Johan | Runs 21 Dec 10:30; the prompt is correct. Takes hours: Johan blocks the morning | 21 Dec | nothing |

## PR 166 and 168

Reviewed 10 Dec (independent agent, sizes and the email gap re-checked by hand). Both build and type-check; lint and test failures are the same on `staging`.

**PR 166, workbook lesson player: ready after fixes.**
- Blocking: the eight stage films are committed at 1080p, 320 MB in total, `stage-7.mp4` and `stage-8.mp4` over 60 MB each. Once merged they stay in git history for good. Re-encode to 720p (the PR body says that was the plan) or host them off-repo before merging.
- Blocking: the PR body's durations don't match the files (stage 3 and 6); Ivan confirms which films are final.
- Blocking: `docs/status.md` conflicts with `staging`; resolve it on merge.
- Should fix: the PDF download is named `Flowstate-AI-Setup-Workbook.pdf`, which users see (D43); the PDF cites "2026 surveys from Microsoft and McKinsey" with no source line (add one or cut it); the call button says "free 30-minute audit" here and "free discovery call" in 168: pick one.

**PR 168, /playbook-free/ funnel: not ready.**
- Blocking: the page tells the visitor the playbook is "on its way to your inbox", and nothing sends it (`sequenceIds` empty for playbook signups). Don't merge until the sequence is wired, or change the line first.
- Blocking: signups get the shared lead tag; if a Kit automation fires on it, playbook leads also get the makeover emails. Ivan checks in Kit.
- Blocking: the VSL (`business-essentials-vsl.mp4`, 6:26) hasn't been watched for the NZ$6,000 and deposit line taken off the site under D70, or for client claims. Ivan or Johan watches it.
- Should fix (privacy): the page pre-fills name, email and phone from the URL query, and the Meta pixel's PageView then carries that URL to Meta. Drop the URL pre-fill or strip the query before the pixel loads. The Calendly link also carries them in its query (same as `/essentials/` today).
- Should fix: the video starts loading in full (38.6 MB) from the first quiz question, which costs mobile data.
- Fine: leads, pixel and alerts only fire on the production hostname; noindex, sitemap and llms.txt are right; keyboard use works.

**Order:** 166 first (the email links point at its lessons and PDF), then the sequence in Kit, then the code that subscribes playbook signups to it (`netlify/lib/playbook.mjs`, `submission-created.mjs`, env var `KIT_SEQUENCE_PLAYBOOK`), then 168, then a test lead that receives email 1, and only then the ad. The email copy and Kit checklist are in `docs/content/workbook-email-sequence-draft.md`, with five questions for Ivan at the end.

### Slack DM to Ivan (draft, Johan sends or edits)

> Hi Ivan, I've had both playbook PRs reviewed. 166 (lessons) is close: the films went in at full HD, 320 MB in the repo, so they need re-encoding to 720p or hosting elsewhere before we merge, and can you confirm the films on it are the final cut? 168 (the ad page) tells people the playbook is on its way, but nothing sends it yet. I've drafted the 5-email sequence for Kit (link). Once you've made the sequence and sent me its ID, I'll wire it up and run a test lead before the ad goes live. Two things only you can check: whether a Kit automation fires on the shared lead tag, and the VSL for the old price line. Five short copy questions are at the bottom of the draft.

## Scheduled tasks

Checked 10 Dec against `main`:
- **14 Dec release (`flowstate-release-2026-12-14-2`), out of date.** Step 1: PRs 173, 158 and 194 already went live in the 9 Dec release run by hand (D76), so there's nothing to confirm. Step 2 names a row 1 guide at `/guides/automate-your-job-management-software/` that was never built: row 1 is post 4, live since 1 Dec (D61). Step 5 says it can't read Johan's email, but the 8 Dec run did (issue 192, closed). Proposed fix: step 1 confirms whatever `staging` holds on 14 Dec is live; step 2 becomes URL Inspection for the two 10 Dec posts (item 1); step 5 reads Johan's Gmail for Fergus, Simpro, Levy Street and TradeFlow replies.
- **21 Dec after-run:** correct as is.
- **11 Dec post-2 inspection (`flowstate-inspect-post2-2`):** add item 1 to it.

## Not in this plan

- Which client is the 60-person business (D72): only needed if a page names it.
- The thin-pages interview: optional since PR 198.
- A company email address for Johan (outreach section 5): Ivan's call.
