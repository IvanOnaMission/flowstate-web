---
title: Workbook Email Sequence (draft)
purpose: Paste-ready copy for the five emails that deliver the free Building Your Best Employee Playbook to /playbook-free/ leads and follow up over about 10 days
read_when: setting up the playbook sequence in Kit, editing the /playbook-free/ funnel, writing follow-up emails for playbook leads
updated: 2026-12-10
status: draft, not set up in Kit, nothing sent
owner: Johan
---

Ivan sets this up in Kit and pastes the copy; nothing here has been sent. The delivery email (email 1) now has a newer draft with the personal plan link and the bonus playbook: `docs/content/playbook-custom-url-email-draft.md`. Emails 2 to 5 below are unchanged. It matches the workbook in PR 166 (`public/playbook/Flowstate-AI-Setup-Workbook.pdf`, lesson player at `/playbook/`) and the funnel in PR 168 (`/playbook-free/`). Every claim about Flow State traces to a decision, listed under Claims used. Merge fields are in Kit's format: `{{ subscriber.first_name }}`, plus two placeholders Ivan replaces with real links: `{{workbook_link}}` (the PDF) and `{{calendly_link}}` (`https://calendly.com/ivan-flowstate/30min`).

Stage names follow the PDF (Set up, Brain, Connect, Focus, Skills, Automations, Team, Automate everything). The lesson player titles some stages differently (Stage 1 "Context", Stage 8 "Map Your Business"); the emails link to lessons by number, so either set of names works.

## Sequence at a glance

| email | send day | audience | goal | CTA |
|---|---|---|---|---|
| 1. Your playbook | 0 (straight away) | both, two CTA variants | deliver the workbook, set expectations | qualified: book the call; nurture: reply with your biggest admin headache, or start lesson 1 |
| 2. Write it down once | 2 | both | get Stage 1 started tonight | fill in "Who we are" with the interview prompt |
| 3. Build the boring thing | 4 | both | Stage 4: pick work by value, not by fun | watch the Stage 4 lesson |
| 4. Same job, your way | 7 | both | Stages 5 and 6: skills, then automations | reply with the one job to hand over first |
| 5. Want it done for you? | 10 | both | direct, low-pressure ask for the call; how to opt out | book the call, or reply "stop" |

## Email 1: delivers the workbook (day 0)

**Subject:** Your Best Employee Playbook
**Preview text:** The workbook, the videos, and where to start.

Hi {{ subscriber.first_name }},

Here's your copy of Building Your Best Employee Playbook:
{{workbook_link}}

It's eight stages, one at a time. Each ends with something you can tick off before you move on. Every stage has a short video that shows the clicks: https://flowstate.net.nz/playbook/

What to expect from me: four more emails over the next ten days. Each one takes one idea from the workbook and shows where it fits in a trade business's week. No spam, and you can opt out any time.

Start with the 90-second intro, then Stage 1. Stage 1 takes about two hours all up, and it's the one that stops the AI guessing about your business.

**[CTA, qualified variant]**
If you'd rather talk it through first, book a free 30-minute call with me. We'll look at where the admin hours go in your business and whether AI is the answer:
{{calendly_link}}

**[CTA, nurture variant]**
One question: what's the admin job that eats most of your week? Hit reply and tell me. Or open lesson 1 now: https://flowstate.net.nz/playbook/stage-1/

Cheers,
Ivan
Flow State

## Email 2: write it down once (day 2)

**Subject:** Why your AI keeps guessing
**Preview text:** Ten minutes tonight fixes most of it.

Hi {{ subscriber.first_name }},

AI with no background on your business is like a new starter nobody has briefed. It guesses.

Stage 1 of the workbook fixes that. Page 7 has a template for the whole business: who you are, what makes you different, your ideal customer, who signs off what, how you talk to customers, and which systems you use.

Here's the shortcut most people miss. You don't have to write it yourself. Paste this into Claude (or whichever AI you use):

"Interview me one question at a time to fill in this template, then give me the finished version."

Then paste the template under it. Answer like you're talking to a new sparky on their first morning. Short lines are fine.

Do the "Who we are" section tonight. It takes about ten minutes, and every answer the AI gives you after that gets better.

Cheers,
Ivan
Flow State

## Email 3: build the boring thing (day 4)

**Subject:** Build the boring thing first
**Preview text:** Where your week actually goes.

Hi {{ subscriber.first_name }},

Once AI starts working, the fun ideas are tempting. Stage 4 of the workbook is about not doing that.

Try this on Friday. Take one normal week and write down where the office hours went: enquiries, site visits, quotes, follow-ups, invoices, chasing payments. Next to each, put roughly how long it took and what it costs when it goes wrong.

The job at the top is rarely the exciting one. It's usually something like quotes sitting unsent for days, or invoices nobody has chased. That's the one worth building first.

The workbook calls the result a shortlist: the highest-value tasks, ready to turn into skills in Stage 5.

The Stage 4 video is about four minutes:
https://flowstate.net.nz/playbook/stage-4/

Cheers,
Ivan
Flow State

## Email 4: same job, your way (day 7)

**Subject:** Same job, done your way every time
**Preview text:** A skill first, then a trigger.

Hi {{ subscriber.first_name }},

Two ideas from Stages 5 and 6 that change how AI fits into a trade business.

A skill is a job you've taught the AI to do your way. Writing a quote from your rate card and job notes, say. Same job, same result, whoever on the team asks for it.

An automation is a skill with a trigger. Build the skill first, check it on real jobs, then let something else press the button: a schedule, or the moment a job changes status.

The order matters. If a job doesn't run cleanly by hand, automating it just makes the mess faster. And decide up front where a person signs off. In the setups we build, messages to customers are drafts you approve until you choose to let one send on its own.

What's the one job you'd hand over first? Reply and tell me. I'll tell you honestly whether it's a good first pick.

Cheers,
Ivan
Flow State

## Email 5: want it done for you? (day 10)

**Subject:** Want it set up for you?
**Preview text:** A free 30-minute call, no pressure either way.

Hi {{ subscriber.first_name }},

This is the last email in this series.

You can work through all eight stages yourself; the workbook is built for that. Or you can have it done for you. That's what Flow State does for trade businesses, mostly electricians.

If that's you, book a free 30-minute call. We'll look at where your admin time goes and whether AI is the right fix. If it isn't, I'll say so.

If it's a fit, we set up the foundation in 2 to 3 days: your job software and Xero connected, and an AI brain with your prices, rules and processes. It runs on your own accounts, so you own it. Then we add helpers one at a time, each tested on real past jobs.

{{calendly_link}}

Not for you? No worries. Keep the workbook. Reply "stop" or use the unsubscribe link below and you won't hear from me about this again.

Cheers,
Ivan
Flow State

## Claims used

Every statement about Flow State, its clients, numbers or results in the emails above, with its source. Statements about what the workbook contains come from the PDF and lesson player in PR 166, not from decisions.md.

| claim in the copy | email | source |
|---|---|---|
| A free 30-minute call with Ivan | 1, 5 | D38 (path: free 30-minute call, then plan, foundation, helpers), D25 (p) |
| On the call: where the admin hours go and whether AI is the answer; Ivan says so if it isn't | 1, 5 | D25 (q), Q17 trimmed ("says straight when AI isn't the answer") |
| Flow State sets AI up for trade businesses, mostly electricians | 5 | D05 (electricians the main audience; most clients are electricians), D52 (no plumbing or HVAC client claim made) |
| Foundation set up in 2 to 3 days | 5 | D15 |
| Foundation is job software and Xero connected, plus an AI brain of prices, rules and processes | 5 | D25 (p) |
| It runs on the client's own accounts, so they own it | 5 | D39 |
| Helpers added one at a time, each tested on real past jobs | 5 | D25 (d), D25 (p) |
| Messages to customers are drafts the owner approves until the owner lets one send on its own | 4 | D25 (a), D25 (e) |
| Brand written "Flow State", two words | all | D43 |

Checked against the hard rules: no Flow State prices, fees or percentages (D06, D70; "2 to 3 days" and lesson lengths are times, not prices); no plumbing or HVAC client claim (D52); no cheat sheet, no 30 days of support, no "a person checks every draft" (D50); the training-data line (D51) is not used; no "10+ clients", client names or client results used; no training sessions (D41); "Flow State fixes it" not used (D25 hold). The workbook's own example figures (the "40%" and "$5,000" examples in its templates) are not quoted.

## Kit setup checklist (for Ivan)

1. **Trigger.** Don't start this sequence from the shared lead tag (`KIT_TAG_MAKEOVER_LEAD`): `/essentials/`, `/live/` and `/pack/` leads get that tag too, and it already starts the makeover emails. Create the sequence, then send its id to Johan, who wires it into `submission-created.mjs` for the `playbook-free` form only (the TODO in `netlify/lib/playbook.mjs`), the same way `/live/` and `/pack/` start theirs. A separate playbook tag also works if you prefer a tag-triggered automation; the code needs to set it either way.
2. **Qualified or nurture.** Kit only receives name, email and phone at signup; the quiz answers go to the CRM, not Kit. Until the code also sets a "playbook qualified" tag, send email 1's nurture variant to everyone (or one email with the nurture CTA and the call link as a P.S.). Once the tag exists, use a Kit condition on it to pick the variant.
3. **Timing.** Email 1 immediately; email 2 on day 2; email 3 on day 4; email 4 on day 7; email 5 on day 10. Plain-text template, from Ivan, replies to an inbox Ivan reads (emails 1 and 4 ask for replies).
4. **Merge fields.** `{{ subscriber.first_name }}` (the site already sends it to Kit; set a fallback such as "there"). Replace `{{workbook_link}}` with the PDF's live URL (`https://flowstate.net.nz/playbook/Flowstate-AI-Setup-Workbook.pdf` once PR 166 is released) and `{{calendly_link}}` with `https://calendly.com/ivan-flowstate/30min`. The `/playbook/` lesson links work only after PR 166 is live.
5. **Opt-out.** Keep Kit's unsubscribe footer on every email; email 5 also mentions replying "stop". Unsubscribe by hand anyone who replies "stop".
6. **Test send.** Submit a test lead on the production `/playbook-free/` page (preview and localhost don't post) with an address you can check, and confirm email 1 arrives with the PDF link working. Then remove the test subscriber from Kit and the CRM.
7. **Don't run the ad until a test lead receives email 1.** The page already tells visitors "It's on its way to your inbox."
