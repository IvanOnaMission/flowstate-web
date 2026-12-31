---
title: Jordan's post "How do I keep my data and my company safe while using AI?", as sent
purpose: Source for the blog post /blog/keep-your-data-safe-while-using-ai/ and its claims
read_when: checking where a claim in that post came from
updated: 2026-12-19
audience: [Johan, Jordan, agents]
status: active
stability: stable
owner: Johan
supersedes: none
---

Interviewee: Jordan Statham. Sent on 2026-12-19 as his upload file (a finished post, not a Q&A interview), saved below exactly as sent, after the rule. Read-back: yes (Jordan approved it on 2026-12-19, to go out in the 2026-12-21 Weekly release). Flow State lines rest on D48; New Zealand government, Privacy Commissioner and NCSC statements are quoted from the pages linked in the post; Apple, Ollama, Artificial Analysis and TechRepublic figures are other companies' published figures under D45, each from its linked page. Not a backlog row: Jordan's own question.

Line references: cite as `docs/interviews/keep-your-data-safe-while-using-ai-answers-jordan.md, L<n>`, where n is the line number in the original file (add 17 for the line in this file).

---
---
title: "How do I keep my data and my company safe while using AI?"
slug: keep-your-data-safe-while-using-ai
url: https://flowstate.net.nz/blog/keep-your-data-safe-while-using-ai
meta_title: "How to Keep Your Data and Company Safe While Using AI"
meta_description: "Jordan Statham on keeping your data and company safe while using AI: what to do about hacking and data loss, and when a local setup from Flow State fits."
author: Jordan Statham
author_role: Partner, Business Strategy at Flow State
author_photo: "Jordan's headshot, the same one as on the Flow State About page"
published: PUBLISH_DATE   # the day it goes live, YYYY-MM-DD. Replace every PUBLISH_DATE in this file with the same date.
updated:                  # leave empty on a new post. Fill only after a real change to the words.
summary: "Fear of hacking and data loss shouldn't keep a trade business out of AI: how to cut the risk, when a local model makes sense, and who should be in charge."
related_page: /services/
hero_image: "to choose: a small desktop computer on a shelf in a trade business office, a locked cabinet beside it. A real photo is better than a generated one. Never a recognisable client site or a readable screen from a real system."
hero_alt: "A small desktop computer on a shelf in a trade business office, next to a locked cabinet"
---

<!-- Byline and dates: render from the fields above, straight under the H1.
     "By Jordan Statham, Partner, Business Strategy at Flow State" then "Published <date>".
     Show "Updated <date>" only when the updated field is filled. -->

# How do I keep my data and my company safe while using AI?

If you run a trade business, the fear of being hacked or losing client data is a fair one. It still can't be the reason you stay out of AI. Here is how I'd protect a business, and what to do if client data is your biggest worry.

**Fear of hacking and data loss must not stop you using AI. Learn what protects you, then cut the risk with backups, guardrails, strong logins and updates. If client data is the worry, Flow State can run AI on your own hardware.**

## Are you worried about the security?

Worry is reasonable, but it can't be a barrier. You can't let your worries about hacking and data loss stop you using this technology.

The answer is to do the work of learning what you need to stay protected. Then cut the risk as far as you can, with every safety measure, backup and guardrail you can put in place. A guardrail is a check built into the system that stops the AI doing something it shouldn't. Flow State's advice is to get as close to fully protected as you can, because nobody can remove the risk completely.

It helps to know where the danger really sits. New Zealand's National Cyber Security Centre (NCSC) [responded to 1,164 incidents in the first quarter of 2026](https://www.ncsc.govt.nz/news/quarter-one-sees-significant-cyber-incidents/). Phishing and credential harvesting, which means tricking someone into handing over a login, was the most common type, with 437 incidents. A stolen staff login works whether or not AI is involved, so your people's habits count as much as your software.

Flow State's starting list comes from the New Zealand government's advice:

- Keep your backups somewhere that isn't your own server, and ideally offline. That is the advice on the government's [Own Your Online](https://www.ownyouronline.govt.nz/business/get-protected/top-online-security-tips-for-your-business) small business page.
- Install software updates as soon as they're available (same page).
- Have a person check what the AI is about to do before it acts. The Privacy Commissioner's [expectations for generative AI](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/) say to "ensure human review prior to acting".
- Do a privacy impact assessment before you start, which is a written check of the privacy risks (same Privacy Commissioner page).

## Can I run AI privately on my own computer instead of sending client data to ChatGPT?

Yes. If client data is a big worry, buy the hardware and Flow State can set up a local model for you. Local means it runs on your own equipment, not on someone else's servers.

The setup does two jobs. It hosts your data, with an encrypted backup. And it processes that data with an open-weight model running on AI hardware. An open-weight model is one whose files you can download and run yourself, unlike Claude, which runs only on Anthropic's servers or a cloud partner's.

What you get is simple. When it is set up properly, your client data is never sent to an AI company. Nobody there can see it, keep it or train on it, because they never receive it. The Privacy Commissioner's own [guidance on AI](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf) says: "This may be a reason to prefer AI tools that you can run offline, without sharing back data, or AI tools where the contractual terms stop the provider from using input data for training."

It is expensive. The cheapest setup Flow State's research found that genuinely does the job is an Apple Mac Studio with the M5 Ultra chip and 512 GB of memory, running an open-weight model called DeepSeek V4.1 Flash, which is free to use commercially. Apple's US price for that Mac is US$22,299, in US dollars, as [reported by TechRepublic on 30 October 2026](https://www.techrepublic.com/article/news-apple-mac-studio-512gb-ram-price-specs/). Flow State could not find a published New Zealand price for it. Apple's base Mac Studio is [NZ$11,499 in New Zealand](https://www.apple.com/nz/shop/buy-mac/mac-studio) and US$5,499 in the US. Applying that same gap, the 512 GB model comes to about NZ$46,600 including GST. That is our own estimate, not a quote. Apple's New Zealand prices include GST.

Anything cheaper that Flow State looked at runs models that score well below Claude Sonnet's standard setting.

## Is local AI safe for sensitive client data in New Zealand?

It is safer in one important way, and it still isn't safe on its own. When it is set up properly, your client data is never sent to an AI company. It still needs the same protection as any server in your office: strong logins, encryption, offline backups and regular updates.

Flow State won't promise that no data ever leaves the building, because a local setup doesn't fix these:

- **People and phishing.** A stolen staff login reaches a local AI machine as easily as a cloud one.
- **Backups.** A backup kept in the same building burns with it. A sound plan usually means an encrypted copy kept somewhere else, so one copy does leave the building. That is good practice.
- **The machine's internet connection.** It needs updates and model downloads, and usually web access for its tools. Hidden instructions in a document or web page can trick a model. That is called prompt injection.
- **Cloud switches.** [Ollama](https://ollama.com/library/deepseek-v4.1-flash) is a widely used app for running models locally. On 19 December 2026, three of the five versions of DeepSeek V4.1 Flash it offered were cloud versions. Pick the wrong one and your data leaves.
- **Theft.** A Mac Studio is a small box. Without disk encryption and a locked room, stealing it steals the data.
- **Updates.** A local AI machine is one more machine to keep patched.

New Zealand's privacy law applies to a local box exactly as it does to any other system. [Information privacy principle 5](https://www.privacy.org.nz/privacy-act-2020/privacy-principles/5/) says an agency holding personal information must protect it "by such security safeguards as are reasonable in the circumstances to take" against loss, against access, use, modification or disclosure it hasn't authorised, and against other misuse. This is general information, not legal advice.

## Is local AI worth it?

If client data is a big issue, Flow State thinks yes. It is the route that keeps your data away from AI companies. Be clear about what you are buying.

**How good it is.** The best open model that fits on a single high-end desktop, DeepSeek V4.1 Flash, roughly matches Claude Sonnet 5.5 at its standard setting (the default) on independent tests, but only when it runs at its own maximum effort. On Artificial Analysis's Intelligence Index (version 5.1, December 2026), [DeepSeek V4.1 Flash scored 38](https://artificialanalysis.ai/models/comparisons/deepseek-v4-1-flash-vs-claude-sonnet-5-5) at its maximum effort setting, the same as Sonnet 5.5 at its standard setting. Sonnet 5.5 at full effort scored 52, so Claude at full power is still ahead on the hardest problems. Those scores come from the makers' own full-size copies. A desktop runs a shrunk copy, which is probably a little worse. Its weak spot matters for client work: on the same group's test of not making things up, DeepSeek V4.1 Flash scored -1 against Sonnet 5.5's 30, so its answers need checking.

**How fast it is.** It answers more slowly. On a Mac Studio the model writes at about a third to a half of Sonnet's speed, and it suits one or two people at a time. Reaching that score means running at maximum effort, which on a Mac Studio is an estimated three to four minutes for a fully reasoned answer, against about a minute for Sonnet at its standard setting. Those times are our own estimate from measured speeds.

**Heavy data work.** Set up with a database and a safe place to run calculations, a local model can sort, search and analyse your business data. The model plans the work and ordinary code does the maths. Pasting a spreadsheet into any model, local or cloud, isn't enough. In one March 2026 test, [FinSheet-Bench](https://arxiv.org/abs/2603.07316), ten top cloud models averaged just 48.6% accuracy on the largest financial spreadsheet. Set up that way, a local model from Flow State can organise your databases and your unstructured data, such as emails and documents.

## Who should own AI governance in a business with no compliance team?

Governance means who decides how AI is used and checks the rules are followed. The usual advice is to make one person in charge of it. Flow State recommends one of two routes, and the size of your office decides which.

- **Outsource to experts.** It is the easiest and most reliable route, and for small to medium-sized companies it costs less. The ongoing automations work needs a low-level retainer from Flow State, which is much cheaper than a full-time employee.
- **Use an in-house key person.** This starts to make economic sense for larger companies, those with the equivalent of 15 or more full-time office staff. Get them fully trained on AI and on the security side. Flow State can set up the initial systems, train them to keep the systems running, and teach them how to use the tools to augment work.

A full-time person with deep AI knowledge can speed up everyone's job drastically, and can do augmented work in any area of the company. They are very valuable, provided they are well trained and have a clear objective of what the person asking is trying to achieve.

## What skills does a staff member need to look after our automations?

They need to be quite technical, definitely intelligent, analytic and a problem solver by nature. Flow State's advice is to test for that before they start, with puzzle-solving tests. Then ask:

- Did they enjoy solving the puzzles, even under pressure or a time limit?
- How well did they use logic to solve them?

Even basic IQ testing gives a basic indication of problem-solving ability. Then train them on AI and on the security side, and give them a clear objective for each job.

## In short

Don't let fear of hacking or data loss keep you out of AI. Flow State's advice is to learn what protects you and cut the risk as far as you can, with every backup, guardrail and safety measure. If client data is your biggest worry, a local model keeps it away from AI companies, at a real cost and with real limits. Put someone in charge, whether that is an outside expert or a well-trained person in-house.

## FAQ

### Can we use overseas AI tools with customer data?

Often yes, but you stay responsible. [The Privacy Commissioner says](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf) using offshore providers to store or process your data "is not treated as a disclosure under IPP12, so long as they are not using that information for their own purposes". [Your organisation remains fully responsible](https://privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/2024-11-21-s11-third-party-providers.pdf) for what happens to the information. If a provider uses it for its own purposes, such as AI training data, sharing it could be a disclosure. If client data is a big issue for you, that is when Flow State suggests a local setup, because the data never reaches a provider at all. Anthropic, for example, [says it won't use inputs or outputs from its commercial products for training by default](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) (its page dated 18 August 2026).

### How do I know a free open-source tool is safe to use in my business?

Don't run it straight away on your live business. The joint guidance [Deploying AI Systems Securely](https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/), co-authored by NCSC New Zealand, says: "Carefully inspect models, especially imported pre-trained models, inside a secure development zone prior to considering them for tuning, training, and deployment." Checking that is part of doing the work of learning what keeps you protected, which is the first thing Flow State asks of any business using AI.

### Can someone trick my AI into emailing out private files?

It is a known risk, called prompt injection: hidden instructions in a document or web page that trick the model. The [joint guidance co-authored by NCSC New Zealand](https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/) warns about it and says to validate all input. The Privacy Commissioner also expects a person to check what the AI is about to do before it acts. That is one of the guardrails Flow State says to put in place.

### Is it cheaper to hire an AI consultant or a full-time AI specialist?

For small to medium-sized companies, outsourcing costs less for custom automations and software development. It needs a low-level retainer from Flow State, which is much cheaper than a full-time employee. For larger companies, those with the equivalent of 15 or more full-time office staff, a full-time person with deep AI knowledge starts to be an economically viable cost. At that size they can speed up everyone's job and do augmented work in any area of the company. Flow State can set up the initial systems, train key staff to keep them running, and teach them how to use the tools to augment their work.

If you want to talk through how to protect your business, or whether a local setup makes sense for your client data, [Flow State is happy to have a chat](https://flowstate.net.nz/services/). A quick chat, no pitch deck.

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
  "headline": "How do I keep my data and my company safe while using AI?",
  "description": "Jordan Statham on keeping your data and company safe while using AI: what to do about hacking and data loss, and when a local setup from Flow State fits.",
  "mainEntityOfPage": "https://flowstate.net.nz/blog/keep-your-data-safe-while-using-ai",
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
    {
      "@type": "Question",
      "name": "Can we use overseas AI tools with customer data?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Often yes, but you stay responsible. The Privacy Commissioner says using offshore providers to store or process your data \"is not treated as a disclosure under IPP12, so long as they are not using that information for their own purposes\". Your organisation remains fully responsible for what happens to the information. If a provider uses it for its own purposes, such as AI training data, sharing it could be a disclosure. If client data is a big issue for you, that is when Flow State suggests a local setup, because the data never reaches a provider at all. Anthropic, for example, says it won't use inputs or outputs from its commercial products for training by default (its page dated 18 August 2026)."
      }
    },
    {
      "@type": "Question",
      "name": "How do I know a free open-source tool is safe to use in my business?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Don't run it straight away on your live business. The joint guidance Deploying AI Systems Securely, co-authored by NCSC New Zealand, says: \"Carefully inspect models, especially imported pre-trained models, inside a secure development zone prior to considering them for tuning, training, and deployment.\" Checking that is part of doing the work of learning what keeps you protected, which is the first thing Flow State asks of any business using AI."
      }
    },
    {
      "@type": "Question",
      "name": "Can someone trick my AI into emailing out private files?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "It is a known risk, called prompt injection: hidden instructions in a document or web page that trick the model. The joint guidance co-authored by NCSC New Zealand warns about it and says to validate all input. The Privacy Commissioner also expects a person to check what the AI is about to do before it acts. That is one of the guardrails Flow State says to put in place."
      }
    },
    {
      "@type": "Question",
      "name": "Is it cheaper to hire an AI consultant or a full-time AI specialist?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For small to medium-sized companies, outsourcing costs less for custom automations and software development. It needs a low-level retainer from Flow State, which is much cheaper than a full-time employee. For larger companies, those with the equivalent of 15 or more full-time office staff, a full-time person with deep AI knowledge starts to be an economically viable cost. At that size they can speed up everyone's job and do augmented work in any area of the company. Flow State can set up the initial systems, train key staff to keep them running, and teach them how to use the tools to augment their work."
      }
    }
  ]
}
```
