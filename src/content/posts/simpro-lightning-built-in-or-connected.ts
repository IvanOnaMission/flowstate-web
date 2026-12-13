import type { Post } from "@/lib/post-rules";

/**
 * Jordan's post, built from his upload file (docs/interviews/simpro-lightning-built-in-or-connected-answers-jordan.md).
 * Approved by Jordan on 2026-12-12 for the 2026-12-14 Weekly release. Flow State lines rest on Jordan as co-founder (D48); Simpro's and Anthropic's prices on D45. No hero photo yet.
 */
const post: Post = {
  slug: "simpro-lightning-built-in-or-connected",
  h1: "Built-in or connected? What trades get from Simpro Lightning",
  metaTitle: "Built-in or connected? What trades get from Simpro Lightning",
  description: "Jordan Statham compares Simpro Lightning's built-in AI with a connected AI setup for trades businesses: what each can see, what each costs, and where each fits.",
  card: "What trades businesses get from Simpro Lightning's built-in AI, what it costs, and how a connected AI setup compares.",
  author: "jordan",
  published: "2026-12-14",
  intro: "Simpro Lightning puts AI inside the job management system many trades businesses already use, and that convenience is real. For the same monthly spend, a connected AI setup works differently: it can answer questions across every system you run, look things up on the web, and handle hundreds of requests a day without a credit meter. Here is how the two compare, based on Simpro's own materials and a Simpro sales demo of Lightning in December 2026.",
  directAnswer: "Flow State's view: Lightning suits light AI use, and a connected setup suits daily use. Lightning adds 25% to your Simpro subscription and limits use with credits. A connected setup reaches every system you run, plus the web, with no credit meter.",
  sections: [
    {
      q: "What Simpro Lightning is",
      a: [
        "Lightning is Simpro's AI layer, launched in May 2026 for Simpro, AroFlo, and BigChange, as Flow State read it in Simpro's own materials. At its centre is an assistant called Cooper, with two main tools:",
        {
          list: [
            "JustAsk: ask questions about your business in plain language, build live reports and dashboards, and export the answers.",
            "JustDo: tell it what to do in Simpro, such as raise a quote, create a client and site, book or reschedule work, or draft a client update. Every change is shown for your approval before it happens.",
          ],
        },
        "It also includes field agents in the mobile app: JobScribe turns a tech's spoken notes into tidy job notes, a job preparation agent builds a daily site summary, a client summary agent writes up completed jobs, and a training agent builds step-by-step guides. A GPS time tracking feature clocks techs in and out when they arrive at and leave a site.",
      ],
    },
    {
      q: "What it costs",
      a: [
        "Simpro prices Lightning as a percentage of your existing subscription, not as a flat fee. Its [launch announcement](https://www.simprogroup.com/company/press/simpro-group-unveils-lightning) set the standard uplift at 25%, with a 15% launch rate that ended on 31 May 2026. In return, Simpro offers a Price Lock Guarantee that caps yearly increases at CPI plus 3%.",
        "Flow State's reading of what that means in practice:",
        {
          list: [
            "A business paying $3,000 a month for Simpro would pay about $750 a month more for Lightning at the standard rate. At the launch rate, which has ended, it was $450.",
            "The same AI costs a bigger business far more than a smaller one.",
            "The offer in the Simpro sales demo came with a 36-month term, and leaving early meant paying out the rest of the term. Several recent [Capterra](https://capterra.com.au/reviews/10529/simpro-enterprise) and [Software Advice](https://www.softwareadvice.com/cafm/simpro-enterprise-profile/reviews/) reviews raise the same point.",
          ],
        },
      ],
    },
    {
      q: "The credit limits",
      a: [
        "This is where the difference shows most. In the demo, the Simpro rep described the included allowance as:",
        {
          list: [
            "about 75 to 80 JustAsk questions a month, refreshed monthly, with unused credits lost;",
            "about 350 to 400 JustDo conversations a month;",
            "extra credits at $300 for 15, worth about 85 to 90 more questions, which roll over for three months.",
          ],
        },
        "Flow State works that out as roughly $3.40 a question once you go past the allowance. The rep said most clients stay within it. For a team that uses AI as part of how it works every day, that allowance goes quickly. In my own electrical business, I often pass 80 AI requests before 10am.",
      ],
    },
    {
      q: "What a question actually costs to run",
      a: [
        "It is fair to ask whether those limits simply reflect the cost of running AI models. Flow State's read of the published prices is that the model cost of a typical question is a small fraction of $3.40.",
        "A typical business question might send the model 20,000 to 30,000 tokens of data and instructions and get 1,000 to 2,000 tokens back. At [Anthropic's published API prices](https://platform.claude.com/docs/en/about-claude/pricing), Flow State's approximate cost per question, in US dollars, is:",
        "Claude Haiku 5.5: $0.10 per million tokens in and $0.50 out, so under 1 cent a question.",
        "Claude Sonnet 5.5: $2 per million tokens in and $10 out, so 5 to 8 cents a question.",
        "Claude Opus 5.5: $4 per million tokens in and $20 out, so 10 to 16 cents a question.",
        "A web search adds about 1 cent. In New Zealand dollars, that puts a typical question at roughly 10 to 30 cents, so the add-on price is around 10 to 30 times the raw model cost. Prompt caching and batching can lower it further.",
        "That isn't the whole story. A vendor also pays for engineering, hosting, security, support, and the extra calls an agent makes behind the scenes on complex jobs. So the credit price reflects product and pricing choices as well as model costs. The point for a business owner is simpler: the limit isn't a fixed cost of using AI, and a setup you control doesn't need one.",
      ],
    },
    {
      q: "No internet, by design",
      a: [
        "Lightning only reads data inside Simpro, plus Xero data that comes through Simpro's own integration. The rep was clear that it can't search the web, so it can't check a product spec, pull a datasheet into a prebuild, or compare your prices with the market. Simpro presents this as a choice made for data security and accuracy.",
        "Those are fair concerns. But in Flow State's view, web access is one of the most useful things an AI assistant can do for a trades business, and a connected setup can allow it in a controlled way. You decide which tools can reach the web, which data stays private, and what needs a human sign-off.",
      ],
    },
    {
      q: "What a connected setup does differently",
      a: [
        "Flow State describes a connected setup as a leading model, such as Claude, linked to the systems you already use: your job management software through its API, your accounting, email, calendar, phone system, documents, and the web.",
        "Here is Flow State's side-by-side comparison, one point at a time:",
        "What it can see: Simpro Lightning sees Simpro, plus Xero via Simpro. A connected AI setup sees every system you connect, plus the web.",
        "Usage: Simpro Lightning gives a monthly credit allowance, with top-ups at about $3.40 a question. A connected AI setup is pay for what you use, typically cents a request.",
        "Customisation: Simpro Lightning has fixed agents and workflows. A connected AI setup is built around how your business works.",
        "Model choice: With Simpro Lightning, the model is chosen by the vendor and not disclosed publicly. With a connected AI setup, you choose, and can switch as models improve.",
        "Pricing model: Simpro Lightning costs a percentage of your Simpro subscription, on a multi-year term. A connected AI setup costs a set-up fee, then usage.",
        "Set-up effort: Simpro Lightning is switched on within a day. A connected AI setup needs building and looking after.",
        "Ease of use: Simpro Lightning is built into screens your team already knows. For a connected AI setup, it depends on how it is set up.",
      ],
    },
    {
      q: "Where Lightning makes sense",
      a: [
        "Flow State sees real strengths in Lightning, and for some businesses it will be the right call:",
        {
          list: [
            "It lives inside Simpro, so there is nothing new to learn or log into.",
            "The approval step on every JustDo action is a sensible safety net.",
            "GPS time tracking and the mobile agents are useful on their own, and GPS time tracking doesn't use credits.",
            "It needs no set-up or technical help.",
          ],
        },
        "If you ask a handful of questions a week and want AI to tidy up notes and quotes inside Simpro, Lightning may be all you need.",
      ],
    },
    {
      q: "Where a connected setup fits",
      a: [
        "If AI is part of how your business runs every day, this is where the two differ most. A connected setup can draft a reply using the job, the client's email history, and a supplier's datasheet together. It can check your accounts, spot an overdue invoice, and update the job in one step. And it does this without a monthly meter or a three-year lock-in tied to your software subscription.",
        "At Flow State, we build these setups for trades businesses, connected to the tools our clients already use.",
      ],
    },
  ],
  inShort: "Simpro Lightning puts AI inside Simpro, with a monthly credit allowance and a price set as a percentage of your subscription. Flow State's view is that it suits a business that asks a handful of questions a week. A connected AI setup reaches every system you run, plus the web, and charges by use instead of by credit. For a business that uses AI every day, Flow State's view is that a connected setup suits that kind of use, for the same monthly spend.",
  faq: [
    { q: "What is Simpro Lightning?", a: "Simpro's AI layer, launched in May 2026 for Simpro, AroFlo, and BigChange. Flow State's summary: an assistant called Cooper has JustAsk for questions and reports, and JustDo for actions in Simpro, with every change shown for your approval first." },
    { q: "How much does Simpro Lightning cost?", a: "Simpro prices it as a percentage of your existing subscription: 25% at the standard rate, and 15% at a launch rate that ended on 31 May 2026. Flow State's example: on $3,000 a month, that is about $750 more at the standard rate, or $450 at the launch rate, which has ended. The offer in the demo came with a 36-month term." },
    { q: "How many questions does Simpro Lightning include?", a: "About 75 to 80 JustAsk questions and 350 to 400 JustDo conversations a month, as the Simpro rep described it in the demo. Flow State works out extra credits at roughly $3.40 a question." },
    { q: "Can Simpro Lightning search the web?", a: "No. Simpro's rep was clear that it only reads data inside Simpro, plus Xero data that comes through Simpro's own integration. Flow State's view is that a connected setup can allow web access in a controlled way, with you choosing which tools can reach it." },
    { q: "What is a connected AI setup?", a: "A leading model, such as Claude, linked to the systems you already use: your job management software through its API, your accounting, email, calendar, phone system, documents, and the web. Flow State builds these setups for trades businesses." },
    { q: "Is Simpro Lightning worth it for a small trade business?", a: "If you ask a handful of questions a week and want AI to tidy up notes and quotes inside Simpro, Lightning may be all you need. Flow State's view is that a business using AI every day will find the allowance goes quickly." },
  ],
  closing: "If you are weighing up Lightning, [Flow State is happy to walk you through what a connected setup would look like for your business](/services/).",
  figures: ["$3,000", "$3.40", "$750", "$450", "$300", "$0.10", "$0.50", "$2", "$10", "$4", "$20", "25%", "15%", "3%"],
  sources: [
    { label: "Simpro Lightning launch release, 13 May 2026", href: "https://www.simprogroup.com/company/press/simpro-group-unveils-lightning" },
    { label: "Simpro Lightning page and FAQ", href: "https://www.simprogroup.com/lightning" },
    { label: "Anthropic API pricing", href: "https://platform.claude.com/docs/en/about-claude/pricing" },
    { label: "Capterra AU reviews of Simpro", href: "https://capterra.com.au/reviews/10529/simpro-enterprise" },
    { label: "Software Advice reviews of Simpro", href: "https://www.softwareadvice.com/cafm/simpro-enterprise-profile/reviews/" },
  ],
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/simpro-lightning-built-in-or-connected-answers-jordan.md (his upload file, 2026-12-12, corrected the same day: L24, L26, L32, L39, L43, L45, L51, L110, L112, L118, L124, L128, L132), as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; bold is removed, since the renderer has none, from the direct answer (L26), the list lead-ins (L32, L33), \"$3.40 a question\" (L55), the three model lines (L63, L65, L67) and the seven comparison labels (L85 to L97); the call to action (L146) is the closing line, its link written as the site path /services/; the sixth source (L155, the Simpro sales demo of 11 December 2026) has no web address, so it isn't in the rendered Sources list and is recorded here instead; the schema blocks (L167 to L249) aren't pasted, as the page builds BlogPosting and FAQPage from the same data; published date set by the team for L10's PUBLISH_DATE; no hero photo (L14 says \"to choose\")",
    "Byline, title and author bio: D46 (the bio in the copy, L161, matches it word for word); author photo: the one already on /about/ (L9)",
    "Simpro Group's published facts, another company's published price under D45: launched 13 May 2026 for Simpro, AroFlo and BigChange, with Cooper at its centre; standard uplift 25%, and a 15% launch rate that the release says ran to 31 May 2026; Price Lock Guarantee capping yearly increases at CPI + 3%, written CPI plus 3% in the post: launch release https://www.simprogroup.com/company/press/simpro-group-unveils-lightning, read 2026-12-12 (L30, L39, L124, L128); the four agents (FieldReady, JobReady, JobScribe, JobBrief), JustAsk and GPS Time Tracking: https://www.simprogroup.com/lightning, read 2026-12-12 (L30 to L35)",
    "Simpro sales demo of Lightning, 11 December 2026 (L24, L45, L49 to L55, L75, L105, L132, L136, L155): about 75 to 80 JustAsk questions and 350 to 400 JustDo conversations a month, unused credits lost; extra credits at $300 for 15, about 85 to 90 questions, rolling over for three months; most clients stay within the allowance; a 36-month term, with early exit paying out the term; no web search, Simpro data plus Xero data through Simpro's own integration; GPS time tracking uses no credits",
    "Flow State's own arithmetic on Simpro's prices, not Flow State prices (L43, L55, L128, L132): on an example $3,000 a month subscription, $750 a month more at 25%, and $450 at the 15% launch rate, which has ended; $3.40 a question from $300 for about 85 to 90 questions",
    "Anthropic API prices in US dollars, another company's published prices under D45, from https://platform.claude.com/docs/en/about-claude/pricing (linked L61), read 2026-12-12: Claude Haiku 5.5 $0.10 in and $0.50 out per million tokens (prompts up to 100,000 tokens); Claude Sonnet 5.5 $2 and $10; Claude Opus 5.5 $4 and $20; web search $10 per 1,000 searches, about 1 cent each (L63 to L69). The per-question costs are Flow State's arithmetic at 20,000 to 30,000 tokens in and 1,000 to 2,000 out (L61)",
    "Capterra AU and Software Advice reviews raising the early-exit term: linked inline (L45)",
    "Jordan's own electrical business, named as his own, never a client (D42), its data under D45: often passing 80 AI requests before 10am (L55)",
    "Flow State claims (its view of where Lightning and a connected setup each fit, what a connected setup is and what it can reach, that it builds these setups for trade businesses connected to the tools its clients already use, a set-up fee then usage, the offer to walk a business through a connected setup) (L26, L41, L59, L77, L81, L83, L101, L114, L118, L140, L146): Jordan as co-founder, D48; how the setup differs from built-in AI, worded as a difference, not a ranking, D54(b); the client paying its own AI usage, D06; no Flow State price or result is stated",
    "D30: goes out in the 2026-12-14 Weekly release on Jordan's go of 2026-12-12 (\"Merge for Monday 14 Dec\"). December is over D30's monthly cap; Jordan changed the cap to 4 new pages a week on 2026-12-12 (D80, in review), and this is the second new page in the week of 14 December",
  ],
};

export default post;
