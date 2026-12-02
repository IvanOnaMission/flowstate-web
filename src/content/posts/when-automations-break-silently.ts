import type { Post } from "@/lib/post-rules";

/**
 * Jordan's sixth post, as he wrote it (docs/interviews/when-automations-break-silently-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48). Plan: docs/plans/2026-12-03-blog-post-6.md.
 */
const post: Post = {
  slug: "when-automations-break-silently",
  h1: "How do you know an automation has quietly stopped working?",
  metaTitle: "How Do You Know an Automation Has Quietly Stopped Working?",
  description:
    "How do you know an automation has quietly stopped? Jordan Statham on failing loudly, daily health reports, and what really breaks in his own trade business.",
  card: "How to tell when an automation has quietly stopped: failing loudly, retries and queues, a daily green, orange, or red report, and what actually broke in one trade business.",
  author: "jordan",
  published: "2026-12-03",
  intro:
    "When a trade business hands work to an automation, the risk isn't that it breaks. Everything breaks now and then. The risk is that it breaks quietly, and everyone carries on thinking the work is being done. Here's how Flow State sets up automations so that doesn't happen.",
  directAnswer:
    "You build it so it can't stop quietly. Flow State builds every automation to fail loudly, so a fault sends an alert. In my own electrical business, a daily email shows green, orange, or red, and end-to-end checks catch an automation that runs but does nothing.",
  sections: [
    {
      q: "How do I know an AI automation is actually running, if it can fail silently?",
      a: [
        "Make it impossible for it to fail silently. Flow State's rule for every automation is that it fails loudly.",
        "If a step doesn't go to plan, it sends an alert, either to the person in the business who looks after the systems, or to Flow State.",
        "Behind the alert, there are layers that stop a small fault turning into lost work:",
        {
          list: [
            "Retries. Online software blips, and servers go unreachable for a few minutes. When a step comes back with an error, the automation waits five minutes and tries again, as many times as Flow State sets.",
            "Queues. While the problem clears, the work stacks up in a queue instead of being lost. Once it clears, the queue runs through in order.",
            "An AI step that looks into the fault. When an alert fires, an AI session starts up and reads what happened. It checks the connected software and the computer the automations run on, and works out the cause. Often it can fix the fault itself. Say Microsoft's servers are down for five minutes: it holds the work in the queue, sets itself a reminder to check again in 20 minutes, and reports back once everything has gone through.",
            "A person, last. If the AI can't sort it, it hands the problem to a person at Flow State to fix the cause.",
          ],
        },
        "Every fault, and every fix the system made itself, goes into a log. We go through that log once a month.",
        "Flow State has set up this whole chain for clients, and it runs in my own business.",
      ],
    },
    {
      q: "When a workflow quietly stopped in your own business, who noticed first?",
      a: [
        "Me, usually. Say one of the first automations in a business fails silently. You go back in and ask: if this fails again, how does it tell me? From then on, it fails loudly.",
        "Most of the lessons came that way. Something broke and caused a problem, and next time we built it differently, then iterated and refined it.",
        "Retries, checks, security, failing loudly: I learned each one as the problem turned up, and carried it into the next build. Flow State builds from that long list of lessons.",
        "Loud has its own trap, though. One automation failing over and over can fill an inbox with alerts. Once most of them are false alarms, you stop reading them.",
        "Now that my business has more staff, they notice problems too, and report them.",
        "Flow State's advice is to put a \"report an issue\" button into anything you build, so the people using it can flag a problem the moment they see it.",
      ],
    },
    {
      q: "What broke in the first five weeks of running a daily automation?",
      a: [
        "Plenty. Before I started building with AI, my business had about 50 automations running on Zapier, Pabbly Connect, and a few small custom code connections.",
        "In early 2026 I moved them all to n8n, automation software that runs on an always-on computer in our office.",
        "The start was a nightmare. I was still learning, and the AI models were nowhere near as good at writing code as they are now.",
        "What broke in my own business:",
        {
          list: [
            "Automations that ran, failed quietly, and told nobody.",
            "Automations that stopped halfway, and we had to work out why.",
            "Automations that hit an error once and never tried again, because nothing told them to retry.",
          ],
        },
        "Since then I've studied software engineering properly, from the textbooks, and turned what went wrong into a playbook: the core concepts for how efficient, robust workflows should be built, in code or in node-based software like n8n, what the traps are, and what to stay away from.",
        "Flow State builds to that playbook.",
      ],
    },
    {
      q: "When a silent failure hit you, what did it actually cost?",
      a: [
        "Mostly frustration. When an automation failed, the person running my office had to go back to doing that job by hand, and they weren't happy about it.",
        "But going back to the manual way doesn't cost extra time, only the annoyance of it failing. That holds once you know it has failed, which is why the alert matters.",
        "Every error is logged, and the system works out two things: how to get past it, and how to stop it happening again. That fix goes back into the system.",
        "My systems still fail now and then, because they rely on other software. But in my business they hardly ever fail now, and when they do, it's usually because another service is down, not the automation.",
        "Most of them are node-based. Each step is a box joined to the next, running in order with simple if-this-then-that rules.",
        "Flow State likes them for that reason: they're easy to follow, and easy to fix after the fact.",
      ],
    },
    {
      q: "How do you tell 'nothing happened today' apart from 'the automation is dead'?",
      a: [
        "With a daily report. In my business, an email from the automation system lands every morning with the headline at the top, like a traffic light. Flow State has set up the same morning report for clients. It has three colours:",
        {
          list: [
            "Green: everything's okay.",
            "Orange: there were errors, and the system fixed them. It shows which ones, how it fixed each one, and what changed to stop it coming back.",
            "Red: a critical process is down and the system can't fix it itself. That's when we look into it.",
          ],
        },
        "Red is usually one of two things. A hardware problem, like the computer running low on disk space.",
        "Or something has been logged out. The one thing the system can't do is log itself back in, especially past two-factor sign-in, the code sent to your phone.",
        "That's annoying, but it's there for your safety.",
        "How much the report needs to show depends on how complex the setup is.",
      ],
    },
    {
      q: "How do you catch an automation that runs fine but does nothing?",
      a: [
        "Check both ends. Flow State builds in end-to-end checks: when a trigger comes in, the action at the other end must happen.",
        "If the trigger arrives and the action doesn't, the automation counts that as a failure and alerts loudly.",
        "The first sign is often simpler: results aren't turning up where they should.",
        "When that happens, the fault is almost always at one end, not in the middle.",
        "Either the thing that starts the automation has stopped sending, or the connection to the software at the far end is broken. The automation in between is rarely the problem.",
      ],
    },
    {
      q: "What checks can a non-technical owner actually run?",
      a: [
        "For the most part, none. Flow State sets things up so the owner doesn't need to check anything. The system tells them.",
        "Take a login that has run out. The owner gets an email in the morning: this process is down, and we need you to log in.",
        "The email never asks for your passkey. It tells you where to go to log in, and that sign-in has two-factor on it too.",
        "When something critical needs bringing back online, the email gives a short list of steps to follow.",
      ],
    },
    {
      q: "What should you actually monitor once an automation is live?",
      a: [
        "Less than you'd think. You watch the outputs, and you see those as they happen.",
        "The real check is built into the work. Flow State keeps a person in the loop at checkpoints, the same way you'd check a junior's work.",
        "The automation does a stack of work, sets the job up at a stage, and waits.",
        "A person looks it over, fixes anything that needs it, and moves it on to the next stage, where the next round of automation runs.",
        "Your workflow probably works like this already. Quote to job to invoice has stages built in.",
        "The difference is that the person moving the job along no longer does the tedious manual part. They check it.",
      ],
    },
    {
      q: "Who should get the alert when an automation breaks overnight?",
      a: [
        "It depends how the business is set up with Flow State.",
        "If Flow State looks after your automations on an ongoing basis, the alerts come to Flow State, and we work out what's wrong and fix it remotely.",
        "If you have someone technical in the business, the alerts can go to them.",
        "Either way, it won't happen often. Most fixes are one of two things: waiting for another service to come back online, or logging back in. We can't control either of them.",
      ],
    },
    {
      q: "Do you track when logins expire, or find out when an automation dies?",
      a: [
        "We track them. In my business, and in the systems Flow State has set up for clients, the system logs every login and when it expires, and sends an alert a day or so before one needs renewing.",
        "We can make that alert as loud as you like. A lot of the time it still gets ignored until the login runs out.",
        "That's why the queue matters. When a login lapses, the work that needs it waits in a queue instead of failing. Once someone logs back in, the queue runs through in order and the backlog is done in minutes.",
        "Flow State puts the same check on the dashboards it builds for clients, which are one of the first things it builds: a \"system health\" panel near the top, with the same green, orange, and red.",
      ],
    },
    {
      q: "How do you handle errors across 20 automations without checking each by hand?",
      a: [
        "You don't check them by hand. Flow State's setup sorts the errors for you.",
        "Critical errors alert straight away. Errors the system fixed itself, and small ones that keep coming back, go into a log that comes through daily.",
        "Once a month we pull a report on which errors came up most, and change things so they stop.",
        "And if 20 automations are failing at once, the automations usually aren't the problem.",
        "The cause is something they share: the computer or server they run on, its internet connection, or the servers and software they connect to.",
      ],
    },
    {
      q: "How many of your automations broke in the last month?",
      a: [
        "Five or six, in a typical month. By Flow State's count, 122 systems were running in my business as at November 2026, so five or six is pretty minimal.",
        "Most of those errors the system fixes itself, which is how it's designed. The rest I can usually fix the same day, because I'm the one running them.",
      ],
    },
  ],
  inShort:
    "The automation to worry about is the one that stops without telling you. Flow State builds every automation to fail loudly, retry, and queue its work, so a fault becomes an alert instead of lost work. A daily report shows green, orange, or red, and end-to-end checks catch an automation that runs but does nothing. Most fixes come down to logging back in or waiting for another company's server, and a person still checks the work at each stage.",
  faq: [
    {
      q: "Why should an automation fail loudly instead of quietly when something goes wrong?",
      a: "Because a quiet failure leaves everyone thinking the work is being done. A loud one sends an alert, so someone can fix it or do the job by hand. Flow State builds every automation to fail loudly, then retry and queue the work while the fault clears.",
    },
    {
      q: "What is a silent failure in an automation?",
      a: "It's an automation that stops working and tells nobody. It might run and fail quietly, stop halfway, or hit one error and never try again. Flow State's fix is to make every failure send an alert.",
    },
    {
      q: "Is there a way to automatically fix broken automations?",
      a: "Often, yes. Flow State sets up an AI step that starts when an alert fires, works out the cause, and fixes what it can, such as waiting out a server outage and rerunning the queued work. Anything it can't fix goes to a person at Flow State.",
    },
    {
      q: "How do I get one alert when something fails instead of a flood of emails?",
      a: "Sort the errors. Flow State sends critical errors straight away and puts the rest in one daily report: green for all okay, orange for errors already fixed, red for a problem that needs a person. False alarms get fixed at the cause, so the alerts stay worth reading.",
    },
    {
      q: "How do you make an automation reliable when the other company's system goes down?",
      a: "You can't stop their outage, but you can stop it losing work. Flow State builds in retries, which wait five minutes and try again, and queues, which hold the work until the service is back and then run it through in order.",
    },
    {
      q: "What should I check when an automation stops running?",
      a: "Check both ends first. In my experience the automation in the middle is rarely the problem. Either the trigger that starts it has stopped sending, or the connection to the software at the far end has broken. Flow State's end-to-end checks flag exactly that.",
    },
  ],
  closing:
    "If you want to know whether your automations would tell you when they stop, [Flow State is happy to take a look](https://flowstate.net.nz/services/). A quick chat, no pitch deck.",
  image: {
    src: "/assets/blog/when-automations-break-silently/hero.jpg",
    alt: "Two people at a meeting table, one reading a phone and the other working on a laptop",
    width: 2000,
    height: 796,
  },
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/when-automations-break-silently-answers-jordan.md (sent 2026-12-03), published as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; the direct answer (L26) loses its bold; the bold lead-ins of the two lists (L36 to L39, L95 to L97) are plain text, since the renderer has no bold; the four \"In short\" paragraphs (L187 to L193) are one paragraph; the call-to-action line (L221) is the closing line; the schema blocks (L229 to L271) aren't pasted, as the page builds BlogPosting and FAQPage from the same data",
    "Cut for D41 (training is not standard), flagged to Jordan: \"Flow State trains them on what to look for when something fails and how to fix it, and we're there if they get stuck.\" (L151)",
    "Cut as an unconfirmed package term (Johan's call in session 2026-12-03; D50 holds Flow State's support terms until Ivan sets them), flagged to Jordan: \"It works the same way for clients on a Flow State monthly retainer. Alert handling is part of the service, so the system just works.\" (L183); kept, as live post 2 already says the same under D48: alerts go to a person at Flow State who fixes the fault when Flow State looks after the automations (L39, L147, FAQ L207), D66",
    "Byline, title and author bio: D46 (the bio in the copy, L227, matches it word for word); author photo: the one already on /about/ (Jordan asked for it, L9)",
    "Flow State claims (fail loudly as a rule for every automation, retries, queues, the AI step, the person at Flow State as last step, the monthly log review, the chain and the morning report set up for clients, end-to-end checks, login tracking, the system health panel on client dashboards, a person in the loop at checkpoints, alerts going to Flow State when it looks after the automations, the playbook Flow State builds to): Jordan as co-founder, D48 (settled by Ivan 2026-11-30); none contradicts a settled decision once L151 and L183 are cut",
    "Jordan's own business data (D42: named as his own business, never a client): about 50 automations on Zapier, Pabbly Connect and custom code before the move (L61); moved to n8n in early 2026 (L63); five or six breaks in a typical month, 122 systems running as at November 2026 (L179). No prices or percentages, so no figures entry",
    "Hero photo: a real Flow State photo from public/assets/real/ (bg-context_05.jpg, not shown on any page), reused until Jordan sends his own; Jordan's suggested hero (L14) isn't used, as no such photo exists; the people are not named in the alt",
  ],
};

export default post;
