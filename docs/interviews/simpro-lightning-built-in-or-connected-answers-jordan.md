---
title: Jordan's post "Built-in or connected? What trades get from Simpro Lightning", as sent
purpose: Source for the blog post /blog/simpro-lightning-built-in-or-connected/ and its claims
read_when: checking where a claim in that post came from
updated: 2026-12-12
audience: [Johan, Jordan, agents]
status: active
stability: stable
owner: Johan
supersedes: none
---

Interviewee: Jordan Statham. Sent on 2026-12-12 as his upload file (a finished post, not a Q&A interview), saved below exactly as sent, between the two rules. Read-back: pending. The post is in a draft PR for Jordan's review on the Netlify preview, and is not approved to publish until he says yes. Flow State lines rest on D48; his own business data on D42 and D45; Simpro's and Anthropic's published prices on D45, from each company's linked page, read 2026-12-12; the credit allowances, add-on price and contract term come from a Simpro sales demo of Lightning on 11 December 2026 (L155). Not a backlog row: Jordan's own question. Corrected on 2026-12-12, before publishing, to match Simpro's own pages: the 15% rate is described as a launch rate that ended on 31 May 2026 (L26, L39, L43, L128, and the schema copy at L212), and "Just Ask" is spelt "JustAsk" (L32, L51, L124, L132, L204, L220). Corrected again by Jordan on 2026-12-12: the two demo lines are written neutrally (L24, L45); and, as D54(b) asks, the comparison says how a connected setup differs rather than ranking it (L24, L110, L112, L118). The file below is the corrected file.

Line references: cite as `docs/interviews/simpro-lightning-built-in-or-connected-answers-jordan.md, L<n>`, where n is the line number in the original file (add 17 for the line in this file).

---
---
title: "Built-in or connected? What trades get from Simpro Lightning"
slug: simpro-lightning-built-in-or-connected
url: https://flowstate.net.nz/blog/simpro-lightning-built-in-or-connected
meta_title: "Built-in or connected? What trades get from Simpro Lightning"
meta_description: "Jordan Statham compares Simpro Lightning's built-in AI with a connected AI setup for trades businesses: what each can see, what each costs, and where each fits."
author: Jordan Statham
author_role: Partner, Business Strategy at Flow State
author_photo: "Jordan's headshot, the same one as on the Flow State About page"
published: PUBLISH_DATE   # the day it goes live, YYYY-MM-DD. Replace every PUBLISH_DATE in this file with the same date.
updated:                  # leave empty on a new post. Fill only after a real change to the words.
summary: "What trades businesses get from Simpro Lightning's built-in AI, what it costs, and how a connected AI setup compares."
related_page: /services/
hero_image: "to choose: a tradie at a laptop comparing two job management screens"
hero_alt: "A tradie at a laptop comparing two job management screens"
---

<!-- Byline and dates: render from the fields above, straight under the H1.
     "By Jordan Statham, Partner, Business Strategy at Flow State" then "Published <date>".
     Show "Updated <date>" only when the updated field is filled. -->

# Built-in or connected? What trades get from Simpro Lightning

Simpro Lightning puts AI inside the job management system many trades businesses already use, and that convenience is real. For the same monthly spend, a connected AI setup works differently: it can answer questions across every system you run, look things up on the web, and handle hundreds of requests a day without a credit meter. Here is how the two compare, based on Simpro's own materials and a Simpro sales demo of Lightning in December 2026.

**Flow State's view: Lightning suits light AI use, and a connected setup suits daily use. Lightning adds 25% to your Simpro subscription and limits use with credits. A connected setup reaches every system you run, plus the web, with no credit meter.**

## What Simpro Lightning is

Lightning is Simpro's AI layer, launched in May 2026 for Simpro, AroFlo, and BigChange, as Flow State read it in Simpro's own materials. At its centre is an assistant called Cooper, with two main tools:

- **JustAsk:** ask questions about your business in plain language, build live reports and dashboards, and export the answers.
- **JustDo:** tell it what to do in Simpro, such as raise a quote, create a client and site, book or reschedule work, or draft a client update. Every change is shown for your approval before it happens.

It also includes field agents in the mobile app: JobScribe turns a tech's spoken notes into tidy job notes, a job preparation agent builds a daily site summary, a client summary agent writes up completed jobs, and a training agent builds step-by-step guides. A GPS time tracking feature clocks techs in and out when they arrive at and leave a site.

## What it costs

Simpro prices Lightning as a percentage of your existing subscription, not as a flat fee. Its [launch announcement](https://www.simprogroup.com/company/press/simpro-group-unveils-lightning) set the standard uplift at 25%, with a 15% launch rate that ended on 31 May 2026. In return, Simpro offers a Price Lock Guarantee that caps yearly increases at CPI plus 3%.

Flow State's reading of what that means in practice:

- A business paying $3,000 a month for Simpro would pay about $750 a month more for Lightning at the standard rate. At the launch rate, which has ended, it was $450.
- The same AI costs a bigger business far more than a smaller one.
- The offer in the Simpro sales demo came with a 36-month term, and leaving early meant paying out the rest of the term. Several recent [Capterra](https://capterra.com.au/reviews/10529/simpro-enterprise) and [Software Advice](https://www.softwareadvice.com/cafm/simpro-enterprise-profile/reviews/) reviews raise the same point.

## The credit limits

This is where the difference shows most. In the demo, the Simpro rep described the included allowance as:

- about 75 to 80 JustAsk questions a month, refreshed monthly, with unused credits lost;
- about 350 to 400 JustDo conversations a month;
- extra credits at $300 for 15, worth about 85 to 90 more questions, which roll over for three months.

Flow State works that out as roughly **$3.40 a question** once you go past the allowance. The rep said most clients stay within it. For a team that uses AI as part of how it works every day, that allowance goes quickly. In my own electrical business, I often pass 80 AI requests before 10am.

## What a question actually costs to run

It is fair to ask whether those limits simply reflect the cost of running AI models. Flow State's read of the published prices is that the model cost of a typical question is a small fraction of $3.40.

A typical business question might send the model 20,000 to 30,000 tokens of data and instructions and get 1,000 to 2,000 tokens back. At [Anthropic's published API prices](https://platform.claude.com/docs/en/about-claude/pricing), Flow State's approximate cost per question, in US dollars, is:

**Claude Haiku 5.5:** $0.10 per million tokens in and $0.50 out, so under 1 cent a question.

**Claude Sonnet 5.5:** $2 per million tokens in and $10 out, so 5 to 8 cents a question.

**Claude Opus 5.5:** $4 per million tokens in and $20 out, so 10 to 16 cents a question.

A web search adds about 1 cent. In New Zealand dollars, that puts a typical question at roughly 10 to 30 cents, so the add-on price is around 10 to 30 times the raw model cost. Prompt caching and batching can lower it further.

That isn't the whole story. A vendor also pays for engineering, hosting, security, support, and the extra calls an agent makes behind the scenes on complex jobs. So the credit price reflects product and pricing choices as well as model costs. The point for a business owner is simpler: the limit isn't a fixed cost of using AI, and a setup you control doesn't need one.

## No internet, by design

Lightning only reads data inside Simpro, plus Xero data that comes through Simpro's own integration. The rep was clear that it can't search the web, so it can't check a product spec, pull a datasheet into a prebuild, or compare your prices with the market. Simpro presents this as a choice made for data security and accuracy.

Those are fair concerns. But in Flow State's view, web access is one of the most useful things an AI assistant can do for a trades business, and a connected setup can allow it in a controlled way. You decide which tools can reach the web, which data stays private, and what needs a human sign-off.

## What a connected setup does differently

Flow State describes a connected setup as a leading model, such as Claude, linked to the systems you already use: your job management software through its API, your accounting, email, calendar, phone system, documents, and the web.

Here is Flow State's side-by-side comparison, one point at a time:

**What it can see:** Simpro Lightning sees Simpro, plus Xero via Simpro. A connected AI setup sees every system you connect, plus the web.

**Usage:** Simpro Lightning gives a monthly credit allowance, with top-ups at about $3.40 a question. A connected AI setup is pay for what you use, typically cents a request.

**Customisation:** Simpro Lightning has fixed agents and workflows. A connected AI setup is built around how your business works.

**Model choice:** With Simpro Lightning, the model is chosen by the vendor and not disclosed publicly. With a connected AI setup, you choose, and can switch as models improve.

**Pricing model:** Simpro Lightning costs a percentage of your Simpro subscription, on a multi-year term. A connected AI setup costs a set-up fee, then usage.

**Set-up effort:** Simpro Lightning is switched on within a day. A connected AI setup needs building and looking after.

**Ease of use:** Simpro Lightning is built into screens your team already knows. For a connected AI setup, it depends on how it is set up.

## Where Lightning makes sense

Flow State sees real strengths in Lightning, and for some businesses it will be the right call:

- It lives inside Simpro, so there is nothing new to learn or log into.
- The approval step on every JustDo action is a sensible safety net.
- GPS time tracking and the mobile agents are useful on their own, and GPS time tracking doesn't use credits.
- It needs no set-up or technical help.

If you ask a handful of questions a week and want AI to tidy up notes and quotes inside Simpro, Lightning may be all you need.

## Where a connected setup fits

If AI is part of how your business runs every day, this is where the two differ most. A connected setup can draft a reply using the job, the client's email history, and a supplier's datasheet together. It can check your accounts, spot an overdue invoice, and update the job in one step. And it does this without a monthly meter or a three-year lock-in tied to your software subscription.

At Flow State, we build these setups for trades businesses, connected to the tools our clients already use.

## In short

Simpro Lightning puts AI inside Simpro, with a monthly credit allowance and a price set as a percentage of your subscription. Flow State's view is that it suits a business that asks a handful of questions a week. A connected AI setup reaches every system you run, plus the web, and charges by use instead of by credit. For a business that uses AI every day, Flow State's view is that a connected setup suits that kind of use, for the same monthly spend.

## FAQ

### What is Simpro Lightning?

Simpro's AI layer, launched in May 2026 for Simpro, AroFlo, and BigChange. Flow State's summary: an assistant called Cooper has JustAsk for questions and reports, and JustDo for actions in Simpro, with every change shown for your approval first.

### How much does Simpro Lightning cost?

Simpro prices it as a percentage of your existing subscription: 25% at the standard rate, and 15% at a launch rate that ended on 31 May 2026. Flow State's example: on $3,000 a month, that is about $750 more at the standard rate, or $450 at the launch rate, which has ended. The offer in the demo came with a 36-month term.

### How many questions does Simpro Lightning include?

About 75 to 80 JustAsk questions and 350 to 400 JustDo conversations a month, as the Simpro rep described it in the demo. Flow State works out extra credits at roughly $3.40 a question.

### Can Simpro Lightning search the web?

No. Simpro's rep was clear that it only reads data inside Simpro, plus Xero data that comes through Simpro's own integration. Flow State's view is that a connected setup can allow web access in a controlled way, with you choosing which tools can reach it.

### What is a connected AI setup?

A leading model, such as Claude, linked to the systems you already use: your job management software through its API, your accounting, email, calendar, phone system, documents, and the web. Flow State builds these setups for trades businesses.

### Is Simpro Lightning worth it for a small trade business?

If you ask a handful of questions a week and want AI to tidy up notes and quotes inside Simpro, Lightning may be all you need. Flow State's view is that a business using AI every day will find the allowance goes quickly.

If you are weighing up Lightning, [Flow State is happy to walk you through what a connected setup would look like for your business](https://flowstate.net.nz/services/).

## Sources

- [Simpro Lightning launch release, 13 May 2026](https://www.simprogroup.com/company/press/simpro-group-unveils-lightning)
- [Simpro Lightning page and FAQ](https://www.simprogroup.com/lightning)
- [Anthropic API pricing](https://platform.claude.com/docs/en/about-claude/pricing)
- [Capterra AU reviews of Simpro](https://capterra.com.au/reviews/10529/simpro-enterprise)
- [Software Advice reviews of Simpro](https://www.softwareadvice.com/cafm/simpro-enterprise-profile/reviews/)
- Simpro sales demo of Lightning, 11 December 2026 (credit allowances and add-on price as described by the rep)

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
  "headline": "Built-in or connected? What trades get from Simpro Lightning",
  "description": "Jordan Statham compares Simpro Lightning's built-in AI with a connected AI setup for trades businesses: what each can see, what each costs, and where each fits.",
  "mainEntityOfPage": "https://flowstate.net.nz/blog/simpro-lightning-built-in-or-connected",
  "datePublished": "PUBLISH_DATE",
  "dateModified": "PUBLISH_DATE",
  "author": {
    "@type": "Person",
    "name": "Jordan Statham",
    "jobTitle": "Partner, Business Strategy",
    "worksFor": {
      "@type": "Organization",
      "name": "Flow State",
      "url": "https://flowstate.net.nz"
    }
  },
  "publisher": {
    "@type": "Organization",
    "name": "Flow State",
    "url": "https://flowstate.net.nz"
  }
}
```

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Simpro Lightning?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simpro's AI layer, launched in May 2026 for Simpro, AroFlo, and BigChange. Flow State's summary: an assistant called Cooper has JustAsk for questions and reports, and JustDo for actions in Simpro, with every change shown for your approval first."
      }
    },
    {
      "@type": "Question",
      "name": "How much does Simpro Lightning cost?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Simpro prices it as a percentage of your existing subscription: 25% at the standard rate, and 15% at a launch rate that ended on 31 May 2026. Flow State's example: on $3,000 a month, that is about $750 more at the standard rate, or $450 at the launch rate, which has ended. The offer in the demo came with a 36-month term."
      }
    },
    {
      "@type": "Question",
      "name": "How many questions does Simpro Lightning include?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "About 75 to 80 JustAsk questions and 350 to 400 JustDo conversations a month, as the Simpro rep described it in the demo. Flow State works out extra credits at roughly $3.40 a question."
      }
    },
    {
      "@type": "Question",
      "name": "Can Simpro Lightning search the web?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "No. Simpro's rep was clear that it only reads data inside Simpro, plus Xero data that comes through Simpro's own integration. Flow State's view is that a connected setup can allow web access in a controlled way, with you choosing which tools can reach it."
      }
    },
    {
      "@type": "Question",
      "name": "What is a connected AI setup?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A leading model, such as Claude, linked to the systems you already use: your job management software through its API, your accounting, email, calendar, phone system, documents, and the web. Flow State builds these setups for trades businesses."
      }
    },
    {
      "@type": "Question",
      "name": "Is Simpro Lightning worth it for a small trade business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "If you ask a handful of questions a week and want AI to tidy up notes and quotes inside Simpro, Lightning may be all you need. Flow State's view is that a business using AI every day will find the allowance goes quickly."
      }
    }
  ]
}
```
