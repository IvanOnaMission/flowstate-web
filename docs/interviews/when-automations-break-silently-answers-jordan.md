---
title: Jordan's post "How do you know an automation has quietly stopped working?", as sent
purpose: Source for the blog post /blog/when-automations-break-silently/ and its claims
read_when: checking where a claim in that post came from
updated: 2026-12-03
audience: [Johan, agents]
status: active
stability: stable
owner: Johan
supersedes: none
---

Interviewee: Jordan Statham. Sent by Slack on 2026-12-03 as a finished post (not a Q&A interview), saved below exactly as sent, between the two rules. Read-back: yes (Jordan wrote every line himself). Flow State lines rest on D48; plan `docs/plans/2026-12-03-blog-post-6.md`. Not a backlog row: Jordan's own question.

Line references: cite as `docs/interviews/when-automations-break-silently-answers-jordan.md, L<n>`, where n is the line number in the original file (add 17 for the line in this file).

---
---
title: "How do you know an automation has quietly stopped working?"
slug: when-automations-break-silently
url: https://flowstate.net.nz/blog/when-automations-break-silently
meta_title: "How Do You Know an Automation Has Quietly Stopped Working?"
meta_description: "How do you know an automation has quietly stopped? Jordan Statham on failing loudly, daily health reports, and what really breaks in his own trade business."
author: Jordan Statham
author_role: Partner, Business Strategy at Flow State
author_photo: "Jordan's headshot, the same one as on the Flow State About page"
published: PUBLISH_DATE   # the day it goes live, YYYY-MM-DD. Replace every PUBLISH_DATE in this file with the same date.
updated:                  # leave empty on a new post. Fill only after a real change to the words.
summary: "How to tell when an automation has quietly stopped: failing loudly, retries and queues, a daily green, orange, or red report, and what actually broke in one trade business."
related_page: /services/
hero_image: "to choose: a tradie in a work van in the morning, reading a short email on a phone before the first job"
hero_alt: "A tradie in a work van in the morning, reading a short email on a phone before the first job"
---

<!-- Byline and dates: render from the fields above, straight under the H1.
     "By Jordan Statham, Partner, Business Strategy at Flow State" then "Published <date>".
     Show "Updated <date>" only when the updated field is filled. -->

# How do you know an automation has quietly stopped working?

When a trade business hands work to an automation, the risk isn't that it breaks. Everything breaks now and then. The risk is that it breaks quietly, and everyone carries on thinking the work is being done. Here's how Flow State sets up automations so that doesn't happen.

**You build it so it can't stop quietly. Flow State builds every automation to fail loudly, so a fault sends an alert. In my own electrical business, a daily email shows green, orange, or red, and end-to-end checks catch an automation that runs but does nothing.**

## How do I know an AI automation is actually running, if it can fail silently?

Make it impossible for it to fail silently. Flow State's rule for every automation is that it fails loudly.

If a step doesn't go to plan, it sends an alert, either to the person in the business who looks after the systems, or to Flow State.

Behind the alert, there are layers that stop a small fault turning into lost work:

- **Retries.** Online software blips, and servers go unreachable for a few minutes. When a step comes back with an error, the automation waits five minutes and tries again, as many times as Flow State sets.
- **Queues.** While the problem clears, the work stacks up in a queue instead of being lost. Once it clears, the queue runs through in order.
- **An AI step that looks into the fault.** When an alert fires, an AI session starts up and reads what happened. It checks the connected software and the computer the automations run on, and works out the cause. Often it can fix the fault itself. Say Microsoft's servers are down for five minutes: it holds the work in the queue, sets itself a reminder to check again in 20 minutes, and reports back once everything has gone through.
- **A person, last.** If the AI can't sort it, it hands the problem to a person at Flow State to fix the cause.

Every fault, and every fix the system made itself, goes into a log. We go through that log once a month.

Flow State has set up this whole chain for clients, and it runs in my own business.

## When a workflow quietly stopped in your own business, who noticed first?

Me, usually. Say one of the first automations in a business fails silently. You go back in and ask: if this fails again, how does it tell me? From then on, it fails loudly.

Most of the lessons came that way. Something broke and caused a problem, and next time we built it differently, then iterated and refined it.

Retries, checks, security, failing loudly: I learned each one as the problem turned up, and carried it into the next build. Flow State builds from that long list of lessons.

Loud has its own trap, though. One automation failing over and over can fill an inbox with alerts. Once most of them are false alarms, you stop reading them.

Now that my business has more staff, they notice problems too, and report them.

Flow State's advice is to put a "report an issue" button into anything you build, so the people using it can flag a problem the moment they see it.

## What broke in the first five weeks of running a daily automation?

Plenty. Before I started building with AI, my business had about 50 automations running on Zapier, Pabbly Connect, and a few small custom code connections.

In early 2026 I moved them all to n8n, automation software that runs on an always-on computer in our office.

The start was a nightmare. I was still learning, and the AI models were nowhere near as good at writing code as they are now.

What broke in my own business:

- Automations that ran, failed quietly, and told nobody.
- Automations that stopped halfway, and we had to work out why.
- Automations that hit an error once and never tried again, because nothing told them to retry.

Since then I've studied software engineering properly, from the textbooks, and turned what went wrong into a playbook: the core concepts for how efficient, robust workflows should be built, in code or in node-based software like n8n, what the traps are, and what to stay away from.

Flow State builds to that playbook.

## When a silent failure hit you, what did it actually cost?

Mostly frustration. When an automation failed, the person running my office had to go back to doing that job by hand, and they weren't happy about it.

But going back to the manual way doesn't cost extra time, only the annoyance of it failing. That holds once you know it has failed, which is why the alert matters.

Every error is logged, and the system works out two things: how to get past it, and how to stop it happening again. That fix goes back into the system.

My systems still fail now and then, because they rely on other software. But in my business they hardly ever fail now, and when they do, it's usually because another service is down, not the automation.

Most of them are node-based. Each step is a box joined to the next, running in order with simple if-this-then-that rules.

Flow State likes them for that reason: they're easy to follow, and easy to fix after the fact.

## How do you tell 'nothing happened today' apart from 'the automation is dead'?

With a daily report. In my business, an email from the automation system lands every morning with the headline at the top, like a traffic light. Flow State has set up the same morning report for clients. It has three colours:

- **Green:** everything's okay.
- **Orange:** there were errors, and the system fixed them. It shows which ones, how it fixed each one, and what changed to stop it coming back.
- **Red:** a critical process is down and the system can't fix it itself. That's when we look into it.

Red is usually one of two things. A hardware problem, like the computer running low on disk space.

Or something has been logged out. The one thing the system can't do is log itself back in, especially past two-factor sign-in, the code sent to your phone.

That's annoying, but it's there for your safety.

How much the report needs to show depends on how complex the setup is.

## How do you catch an automation that runs fine but does nothing?

Check both ends. Flow State builds in end-to-end checks: when a trigger comes in, the action at the other end must happen.

If the trigger arrives and the action doesn't, the automation counts that as a failure and alerts loudly.

The first sign is often simpler: results aren't turning up where they should.

When that happens, the fault is almost always at one end, not in the middle.

Either the thing that starts the automation has stopped sending, or the connection to the software at the far end is broken. The automation in between is rarely the problem.

## What checks can a non-technical owner actually run?

For the most part, none. Flow State sets things up so the owner doesn't need to check anything. The system tells them.

Take a login that has run out. The owner gets an email in the morning: this process is down, and we need you to log in.

The email never asks for your passkey. It tells you where to go to log in, and that sign-in has two-factor on it too.

When something critical needs bringing back online, the email gives a short list of steps to follow.

## What should you actually monitor once an automation is live?

Less than you'd think. You watch the outputs, and you see those as they happen.

The real check is built into the work. Flow State keeps a person in the loop at checkpoints, the same way you'd check a junior's work.

The automation does a stack of work, sets the job up at a stage, and waits.

A person looks it over, fixes anything that needs it, and moves it on to the next stage, where the next round of automation runs.

Your workflow probably works like this already. Quote to job to invoice has stages built in.

The difference is that the person moving the job along no longer does the tedious manual part. They check it.

## Who should get the alert when an automation breaks overnight?

It depends how the business is set up with Flow State.

If Flow State looks after your automations on an ongoing basis, the alerts come to Flow State, and we work out what's wrong and fix it remotely.

If you have someone technical in the business, the alerts can go to them.

Flow State trains them on what to look for when something fails and how to fix it, and we're there if they get stuck.

Either way, it won't happen often. Most fixes are one of two things: waiting for another service to come back online, or logging back in. We can't control either of them.

## Do you track when logins expire, or find out when an automation dies?

We track them. In my business, and in the systems Flow State has set up for clients, the system logs every login and when it expires, and sends an alert a day or so before one needs renewing.

We can make that alert as loud as you like. A lot of the time it still gets ignored until the login runs out.

That's why the queue matters. When a login lapses, the work that needs it waits in a queue instead of failing. Once someone logs back in, the queue runs through in order and the backlog is done in minutes.

Flow State puts the same check on the dashboards it builds for clients, which are one of the first things it builds: a "system health" panel near the top, with the same green, orange, and red.

## How do you handle errors across 20 automations without checking each by hand?

You don't check them by hand. Flow State's setup sorts the errors for you.

Critical errors alert straight away. Errors the system fixed itself, and small ones that keep coming back, go into a log that comes through daily.

Once a month we pull a report on which errors came up most, and change things so they stop.

And if 20 automations are failing at once, the automations usually aren't the problem.

The cause is something they share: the computer or server they run on, its internet connection, or the servers and software they connect to.

## How many of your automations broke in the last month?

Five or six, in a typical month. By Flow State's count, 122 systems were running in my business as at November 2026, so five or six is pretty minimal.

Most of those errors the system fixes itself, which is how it's designed. The rest I can usually fix the same day, because I'm the one running them.

It works the same way for clients on a Flow State monthly retainer. Alert handling is part of the service, so the system just works.

## In short

The automation to worry about is the one that stops without telling you.

Flow State builds every automation to fail loudly, retry, and queue its work, so a fault becomes an alert instead of lost work.

A daily report shows green, orange, or red, and end-to-end checks catch an automation that runs but does nothing.

Most fixes come down to logging back in or waiting for another company's server, and a person still checks the work at each stage.

## FAQ

### Why should an automation fail loudly instead of quietly when something goes wrong?

Because a quiet failure leaves everyone thinking the work is being done. A loud one sends an alert, so someone can fix it or do the job by hand. Flow State builds every automation to fail loudly, then retry and queue the work while the fault clears.

### What is a silent failure in an automation?

It's an automation that stops working and tells nobody. It might run and fail quietly, stop halfway, or hit one error and never try again. Flow State's fix is to make every failure send an alert.

### Is there a way to automatically fix broken automations?

Often, yes. Flow State sets up an AI step that starts when an alert fires, works out the cause, and fixes what it can, such as waiting out a server outage and rerunning the queued work. Anything it can't fix goes to a person at Flow State.

### How do I get one alert when something fails instead of a flood of emails?

Sort the errors. Flow State sends critical errors straight away and puts the rest in one daily report: green for all okay, orange for errors already fixed, red for a problem that needs a person. False alarms get fixed at the cause, so the alerts stay worth reading.

### How do you make an automation reliable when the other company's system goes down?

You can't stop their outage, but you can stop it losing work. Flow State builds in retries, which wait five minutes and try again, and queues, which hold the work until the service is back and then run it through in order.

### What should I check when an automation stops running?

Check both ends first. In my experience the automation in the middle is rarely the problem. Either the trigger that starts it has stopped sending, or the connection to the software at the far end has broken. Flow State's end-to-end checks flag exactly that.

If you want to know whether your automations would tell you when they stop, [Flow State is happy to take a look](https://flowstate.net.nz/services/). A quick chat, no pitch deck.

<!-- About the author box: after the article, before related posts. Photo on the left, text on the right. -->

## About the author

Jordan Statham is Partner, Business Strategy at Flow State. He is a registered electrician and electrical inspector who runs an Auckland electrical contracting business, and he built its office automations himself.

<!-- SCHEMA: paste both blocks into the page head as <script type="application/ld+json">.
     They are not part of the article text. Skip the BlogPosting block only if the site
     already builds it from the fields above; if it does, check its dates and author match. -->

```json
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "How do you know an automation has quietly stopped working?",
  "description": "How do you know an automation has quietly stopped? Jordan Statham on failing loudly, daily health reports, and what really breaks in his own trade business.",
  "mainEntityOfPage": "https://flowstate.net.nz/blog/when-automations-break-silently",
  "datePublished": "PUBLISH_DATE",
  "dateModified": "PUBLISH_DATE",
  "author": {
    "@type": "Person",
    "name": "Jordan Statham",
    "jobTitle": "Partner, Business Strategy",
    "worksFor": {"@type": "Organization", "name": "Flow State", "url": "https://flowstate.net.nz"}
  },
  "publisher": {"@type": "Organization", "name": "Flow State", "url": "https://flowstate.net.nz"}
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {"@type": "Question", "name": "Why should an automation fail loudly instead of quietly when something goes wrong?",
     "acceptedAnswer": {"@type": "Answer", "text": "Because a quiet failure leaves everyone thinking the work is being done. A loud one sends an alert, so someone can fix it or do the job by hand. Flow State builds every automation to fail loudly, then retry and queue the work while the fault clears."}},
    {"@type": "Question", "name": "What is a silent failure in an automation?",
     "acceptedAnswer": {"@type": "Answer", "text": "It's an automation that stops working and tells nobody. It might run and fail quietly, stop halfway, or hit one error and never try again. Flow State's fix is to make every failure send an alert."}},
    {"@type": "Question", "name": "Is there a way to automatically fix broken automations?",
     "acceptedAnswer": {"@type": "Answer", "text": "Often, yes. Flow State sets up an AI step that starts when an alert fires, works out the cause, and fixes what it can, such as waiting out a server outage and rerunning the queued work. Anything it can't fix goes to a person at Flow State."}},
    {"@type": "Question", "name": "How do I get one alert when something fails instead of a flood of emails?",
     "acceptedAnswer": {"@type": "Answer", "text": "Sort the errors. Flow State sends critical errors straight away and puts the rest in one daily report: green for all okay, orange for errors already fixed, red for a problem that needs a person. False alarms get fixed at the cause, so the alerts stay worth reading."}},
    {"@type": "Question", "name": "How do you make an automation reliable when the other company's system goes down?",
     "acceptedAnswer": {"@type": "Answer", "text": "You can't stop their outage, but you can stop it losing work. Flow State builds in retries, which wait five minutes and try again, and queues, which hold the work until the service is back and then run it through in order."}},
    {"@type": "Question", "name": "What should I check when an automation stops running?",
     "acceptedAnswer": {"@type": "Answer", "text": "Check both ends first. In my experience the automation in the middle is rarely the problem. Either the trigger that starts it has stopped sending, or the connection to the software at the far end has broken. Flow State's end-to-end checks flag exactly that."}}
  ]
}
```

---
