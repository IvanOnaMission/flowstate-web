---
title: SOP, LinkedIn post day
purpose: What happens after a company-page post goes live: Johan's comment, the Slack ask to Ivan and Jordan with talking points, and the 6-hour check
read_when: a LinkedIn post is scheduled or live, editing the LinkedIn scheduled tasks, writing a comment for the page's posts
updated: 2026-12-08
audience: [Johan, agents]
status: active
stability: changing
owner: Johan
supersedes: none
---

The company page reaches almost nobody on its own (25 followers, 0 new in 30 days, `docs/plans/2026-12-06-linkedin-reach-plan.md`). Each post spreads through the team's own profiles: early comments and reposts make LinkedIn show it to more people, and Ivan's and Jordan's contacts are trade owners.

## The day, step by step

| when (NZ time) | what | who |
|---|---|---|
| 7:30 | Post goes live on the company page (scheduled) | Johan schedules |
| about 8:00 | If the post says "Link in the comments": a comment from the Flow State page, "Read it here:" plus the UTM link (below). Then the Slack DM to Ivan and to Jordan: link, what the post says, three talking points and a repost draft (template below) | scheduled task `linkedin-post-day-ask` |
| any time before 13:30 | Johan comments from his own account (rules below) | Johan |
| about 13:30 (6 hours after) | Check the post: who has commented or reposted, reactions, comments. Slack reminder to Ivan or Jordan if they haven't commented or reposted. Comment from Johan's account if he hasn't. If the post says "Link in the comments" and the 8:00 run missed the link comment, post it as the page (backstop, runs even after 18:00) | scheduled task `linkedin-post-6h-check` |

Johan approved the automated Slack DMs on 2026-12-06 ("send a automated slack message to Jordan and Ivan"), and the automated comment from his own account if he hasn't commented ("make sure to do it from my account"). On 2026-12-07 Johan added the link comment from the Flow State page to the 8:00 task ("add the link comments to the 8:00 task"). That approval covers these two tasks and these templates only. Any other Slack message is still drafted first.

## How Alloy's team comments (read 2026-12-06)

What the Alloy Robotics team writes under posts about Alloy (their growth engineer's last 20 comments, and the comments on the company's own posts):

- **Very short.** One line, often two to five words: "see ya there!", "Excited to see you there!!!", "I cannot WAIT to see what you build".
- **Personal, not corporate.** First person, the way they talk, sometimes a joke. They never restate the post or say "great post".
- **Mostly on other people's posts about the company**, such as hackathon participants and sponsors, which puts Alloy in front of those people's networks. Comments on the company's own posts are few.
- **They tag people** to pull them into the thread.

What we take from it, adjusted for NZ trade owners (who don't respond to hype):

1. One or two plain sentences, in Johan's own voice. No "great post", no emoji walls, no hashtags.
2. Add something the post doesn't say: a detail from setting it up, a question for tradies, or why it matters on a real job.
3. Ask a question tradies can answer from experience, so the thread grows ("What's the job that eats your evenings?").
4. Tag a person only if they're in the post or Ivan agreed to it.
5. Also comment where it spreads: when someone else (a client, Fergus, Simpro, a trade group) posts about Flow State or the topic, comment there too.

## Comment rules (all comments for Flow State, by hand or by the task)

- From Johan's personal profile, never as the Flow State page. In the comment box, check the "commenting as" avatar is Johan, not the page.
- No prices, no percentages, no figures that aren't already in the post (D06, D45).
- No claim about clients, numbers or results unless it has a source in `docs/decisions.md`. The safe default is to add a view or a question, not a fact.
- No links (the post or its first comment carries the link).
- "Flow State", two words (D43).
- Only one comment per person per post. Replies to people who comment are fine, in the same style.

Patterns that fit (adapt to the post, never copy word for word):

- Question: "Curious what other sparkies do here: do you quote on site or that night at the table?"
- Builder's view: "The CHECK line is my favourite part to set up. It's the bit that makes owners trust the drafts."
- Point to the job: "This is the one I'd start with if quotes stack up over the weekend."

## Link comment (posted by `linkedin-post-day-ask`)

Only on posts whose text says "Link in the comments" (li-06 and li-08 so far). This covers every future post that says it too, with no change to the task: write "Link in the comments" in the post and put the link in its heading in `docs/content/profile-copy-google-linkedin.md` or `docs/content/linkedin-clips.md` as "(link: `/path/`, in the first comment)". Posted as the Flow State page, not as Johan; the task checks the "commenting as" avatar is the page logo and posts nothing if it can't switch. Skipped if the page has already left a link comment. Text, exactly:

```
Read it here: https://flowstate.net.nz<path>?utm_source=linkedin&utm_medium=social&utm_campaign=li-post&utm_content=<id>
```

The path is the one in the post's heading in `docs/content/profile-copy-google-linkedin.md` ("link: ..., in the first comment"). This is the one exception to "no links" in the comment rules above. If the 8:00 run misses it, the 13:30 check posts the same comment (Johan's go, 2026-12-08).

## Slack DM to Ivan and Jordan (sent by `linkedin-post-day-ask`)

One DM to each, in their own words where possible. Template:

```
Hi <Ivan|Jordan>, today's Flow State post is live: <post URL>
It's about <one line on the post>.

Could you repost it with a line or two of your own this morning? Comments and reposts in the first hours are what get it in front of more people, and your network is the tradies we want.

Ideas you could talk about:
• <talking point 1>
• <talking point 2>
• <talking point 3>

Draft you can use or change:
> <2 to 4 line repost text in their voice>

(Automatic message from Johan's LinkedIn routine.)
```

How the ideas and draft are written:

- **Ivan:** the owner's view: why Flow State exists, what owners ask him, what he'd tell a tradie starting out.
- **Jordan:** his own electrical business, Conduction Company, which runs on Simpro and is not a client (D42); what he has seen break or work there.
- Talking points ask them for their own story ("the job you'd automate first and why"), so the draft is a starting point, not a script.
- Same rules as comments: no prices or percentages, only claims with a source in `docs/decisions.md` (the post's own sources are listed under its text in `docs/content/profile-copy-google-linkedin.md` or `docs/content/linkedin-clips.md`), "Flow State" two words.

## Reminder (sent by `linkedin-post-6h-check`)

Only to whoever hasn't commented on or reposted the post by then:

```
Quick nudge: this morning's Flow State post (<post URL>) doesn't have your comment or repost yet. A one-line comment is enough, or the repost draft from this morning. Thanks!

(Automatic message from Johan's LinkedIn routine.)
```

## The 6-hour check, what it records

The task reports in its run summary: post URL, reactions, comments, reposts, and for Ivan, Jordan and Johan whether each commented or reposted, and what it sent or posted. Johan copies the numbers into the Monday line in `docs/status.md`.

## Limits and risks

- Both tasks run on Johan's computer, through Claude in Chrome with his LinkedIn sign-in. If the app is closed or Chrome isn't connected, the run happens later or not at all; a late run (after 18:00) skips the reminders and the comment and only reports.
- LinkedIn's terms don't allow automated activity on accounts. One comment a post from Johan's own profile is a small volume, but it carries some risk to his account. Johan accepted that on 2026-12-06; if LinkedIn warns him, the comment step stops.
- Ivan's and Jordan's comments are detected by name on the post ("Ivan Barnett", "Jordan Statham"); reposts by the repost list where LinkedIn shows it. If the task can't tell, it says so and sends no reminder.
