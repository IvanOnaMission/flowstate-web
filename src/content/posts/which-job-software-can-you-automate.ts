import type { Post } from "@/lib/post-rules";

/**
 * Jordan's fourth post, as he wrote it (docs/interviews/which-job-software-can-you-automate-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48). Plan: docs/plans/2026-12-01-blog-post-4.md.
 * One sentence is not Jordan's: the referral disclosure after the Simpro pick (D60; Fergus clause cut, D63).
 */
const post: Post = {
  slug: "which-job-software-can-you-automate",
  h1: "Which job management software can you automate in NZ?",
  metaTitle: "Which Job Management Software Can You Automate in NZ?",
  description:
    "Jordan Statham on which NZ job management software can be automated: Simpro, ServiceM8, Fergus, Tradify and more, compared by API, instant alerts and terms.",
  card: "Which job management software trade businesses can connect AI and automations to, compared by API, instant alerts, and what each company's terms allow.",
  author: "jordan",
  published: "2026-12-01",
  updated: "2026-12-07",
  intro:
    "Last checked: 7 December 2026. Most trade businesses pick their job software on features and price. If you want AI and automation doing some of your admin, there's a better test: what can the software actually be connected to? Flow State read 14 of the pages that rank on Google in New Zealand for job software searches in December 2026, and none of them mentions an API, Zapier, webhooks, or n8n. So here's the answer, product by product.",
  directAnswer:
    "Most of them can be automated, but not equally. In Flow State's checks, Simpro and ServiceM8 give automations the most access. Fergus is open but sends no instant alerts, and Tradify has no public API. Check the API and its terms before you sign up.",
  sections: [
    {
      q: "What is the best job management software in New Zealand?",
      a: [
        "For automation, Flow State's pick is Simpro. The reason is its API.",
        "So you know: Flow State has applied to Simpro's partner programme, which pays a fee for referrals.",
        "An API is a published door that lets outside software read and write the data inside your job software. Inside any job system you've got quotes, invoices, jobs, the catalogue, pre-builds, and so on. Each of those areas that the outside can reach is called an endpoint. The more endpoints, and the more of them you can write to as well as read, the more an automation can do for you.",
        "Simpro has the widest API of any product Flow State looked at: customers, sites, leads, quotes, jobs, schedules, timesheets, the catalogue, pre-builds, stock, supplier orders, invoices, and payments. It has been building it for years, and it shows.",
        "The catch is its terms, the strictest Flow State found. Simpro now sells its own AI agents, and its API licence lets it cut off an outside tool it decides overlaps with its own products. It also bans using API data to train AI models. Read them before you build anything on it.",
        "For a smaller business, ServiceM8 is the most open. Its API comes with every paid plan, it sends instant alerts, and it has official connectors for Zapier and n8n, and for AI assistants like Claude and ChatGPT.",
        "Others are on the way. Fergus has an open API, but it can't send instant alerts and it won't let outside software create or send invoices. Tradify has no public API at all.",
        "My read on where this is going: many software companies are putting their effort into AI inside their own product, rather than opening up their API to outside systems. That makes sense for them, because they'd rather sell you the AI themselves. It isn't the best result for you. An outside AI system that controls the software through its API is more cost-effective and can go much deeper.",
        "You'll hear people talk about MCP servers. MCP (Model Context Protocol) is a standard way to connect an AI assistant like Claude, ChatGPT, or Grok to a piece of software. It's just a protocol, and it's the easy part. Building the API underneath is what takes a software company's developers months and months. So look for the API first.",
        "Software without a good API can still be automated through a browser. The AI opens the software in an ordinary web browser and clicks through it the way you would. It works, but it's slower and clunkier than an API. And some vendors' terms forbid it without their permission, so check them first (more on that below).",
        "There's also a new one: Service Ninja, built by an Auckland electrician and inspector, and designed around AI from the start. It's just launching, so it's untested, but Flow State expects big things from it. More on it at the end.",
      ],
    },
    {
      q: "How do I choose between ServiceM8, Tradify, Simpro, AroFlo and Fergus?",
      a: [
        "It comes down to your budget, how big you want the business to grow, and how much you want AI to do for you.",
        "The bigger platforms, like Simpro, are heavy on the wallet. They go much deeper than the surface-level apps. If you plan to go deep with AI, the price matters a lot less, because the benefits of AI in a business are enormous. If you're going down the AI route, which Flow State recommends, Simpro is the way to go as things stand.",
        "If you don't want to go that deep yourself, Flow State thinks Service Ninja is the next best bet. It's forward-thinking, and by my estimate it costs much less than Simpro.",
        "For the rest, it's about what you want out of them. They all have a big list of pros and cons. Before you choose, Flow State's advice is:",
        {
          list: [
            "Look at what the company is planning. Check where its development team is taking the software. The last thing you want is to spend months setting up new software and training your staff, only to find it won't do what you planned, because the company isn't building that.",
            "Ask other people in your trade. If you've got industry contacts, give them a call and ask what they think of the software they use.",
            "Don't just go off the salesperson. Get real reports from real users.",
            "Read the one-star reviews. Those are from people so frustrated with one part of the software that they took the time to complain. They show you where it falls short.",
          ],
        },
        "Do this before you switch, because switching can be an absolute nightmare. A big platform can take a full year to get a proper handle on, not the few months you'd expect. It's a real investment, so it has to be the right one.",
      ],
    },
    {
      q: "Which job software can you actually connect AI and automations to?",
      a: [
        "Any of them, in the end. How fast and how well it works depends on how far the software company has developed its API. Here's how the main products compare, from each company's own pages, read by Flow State on 1 December 2026:",
        {
          list: [
            "Public API: [ServiceM8](https://www.servicem8.com/nz/pricing) (on every paid plan), [Simpro](https://www.simprogroup.com/nz/pricing), [Fergus](https://help.fergus.com/en/articles/14605426-fergus-api-personal-access-tokens-pats), and AroFlo (switched on by request, and capped at 2,000 calls a day) all publish one. [Tradify](https://www.tradifyhq.com/integrations/api) says it has none. NextMinute, NZ Trade Group's Katipolt, and Service Ninja have no public API either.",
            "Instant alerts: ServiceM8 and Simpro send your automation an alert the moment something happens, like a quote being accepted. Fergus doesn't, and none were found for AroFlo, so an automation has to keep checking. Tradify has no route for them at all.",
            "Ready-made connectors: ServiceM8 has official Zapier and n8n connectors. Simpro, Fergus, and AroFlo have Zapier apps. Tradify has no Zapier app.",
            "AI-assistant connector (MCP): Among the main trade products, ServiceM8 and Fergus have official ones. Service Ninja's founder says its connector has over a hundred endpoints. Simpro said in September 2026 it doesn't have one. None was found for Tradify or AroFlo.",
            "What the terms allow: Fergus's API terms say outside software can't create, change, or send customer invoices. Simpro's API licence lets it cut off an outside tool it decides overlaps with its own products. ServiceM8 and Fergus ban bots that log in and act like a user without their permission, and Tradify's owner bans AI agents and scripts that pull data out. Simpro and Fergus both ban using their API data to train AI models, and Fergus says its API data can't be passed to another company without the user's consent.",
          ],
        },
        "These pages change often, so check them again before you sign up.",
      ],
    },
    {
      q: "What should I check about the API before I sign up for job software?",
      a: [
        "First, check that it has one. You can still use software without an API, but it's clunky and slow.",
        "Then check how far the API has been developed. Most software companies have a developer portal. You can get your AI assistant to research it for you, or Flow State can do the research on your behalf. Look for:",
        {
          list: [
            "Which parts of the software the API can reach, and which of those it can only read.",
            "Which plan includes API access.",
            "Whether it sends instant alerts when something changes.",
            "What the API terms let an outside system do.",
            "Where the company says it's taking the software next.",
          ],
        },
        "On that last point, a warning. I've seen software companies say \"yes, that's coming\", and three years later there's still nothing. Their development teams are always stretched for time and budget. So never take their word for it that a feature is in development. It could be years before it arrives.",
      ],
    },
    {
      q: "Does it matter if my job software can't send instant alerts to automations?",
      a: [
        "Yes. The faster your automations can act, and the faster your software updates, the better it is for everyone. Nobody wants to wait on a queue when speed matters, and it matters most for quotes and invoices.",
        "Without instant alerts, an automation has to keep checking for changes. On Zapier's free plan, for example, that check happens every 15 minutes. And if your software has to be automated through a browser because its API isn't good enough, you might wait 15 to 20 minutes for data to come through. It's clunkier, and it's more likely to go wrong, because it adds another step where two systems have to talk to each other.",
        "Flow State's view: instant alerts and a good API are a big advantage in any software you plan to automate.",
      ],
    },
    {
      q: "Isn't the AI already built into our job-management software enough?",
      a: [
        "It depends what you mean by enough. The AI built into job software tends to be fairly limited.",
        "Think of your job software as a bubble. The built-in AI lives inside it. It can only draw on the information inside the bubble.",
        "But any serious business owner knows there's a lot more software outside the bubble. Your job software might be the centre of it all, but there's also your accounting software, your forms, your Google Drive or shared drives, your calendar bookings, your CRM and mailing lists, the apps that connect your other apps, and your phone system, which can record calls. There's a huge amount of information outside your job software.",
        "So you can have an AI that lives only inside your job software. Or you can have one on the outside that connects to every source, with one central store of knowledge that keeps growing and keeps getting used. The second one is how you get the most out of AI.",
        "The main thing AI is excellent at is making sense of messy information, the kind that isn't in neat fields. To get the best answers, it needs the best information, from every source.",
        "Here's an example. Say you want to price a job so you keep a certain net profit. The information you need isn't all in your job software. An outside AI system can pull from your accounting software as well, find what you've charged that client before and what your costs were, and work out the price from there.",
        "Then there's the cost. Here are the prices Flow State found on each company's own pages, as at December 2026:",
        {
          list: [
            "Simpro Lightning (its AI agents) was offered at a [15% uplift on existing contracts through 31 May 2026; Simpro's stated rate after that is 25%](https://www.simprogroup.com/company/press/simpro-group-unveils-lightning).",
            "ServiceM8's Office Agent Pro is [NZ$59 a month](https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/office-agent-plans-and-daily-usage); the page doesn't state a GST basis.",
            "Fergus's AI is included [at no extra cost for now](https://help.fergus.com/en/articles/16915626-fergus-assistant-faqs).",
          ],
        },
        "With built-in AI, you get whatever AI model the software company chose to pay for. With an outside system, you can use the strongest models available, with deep reasoning and room for a lot of information at once. Flow State's view is that for most businesses that does a much better job for a fraction of the cost.",
      ],
    },
    {
      q: "Is it worth swapping job software to something new that has AI built in?",
      a: [
        "It depends how deep you want to go.",
        "If you want AI doing most of the core admin in your business, you can't rely on the AI built into a software package. It won't have enough information to work from, and you can't build your own automations from inside it.",
        "If you're not too into technology and you just want the job software to handle basic tasks with a bit of AI, then by all means choose one with basic AI built in.",
        "But you'll never get the same depth that way. Flow State's view is that an outside system, with access to all your information, goes much further for a fraction of the cost.",
      ],
    },
    {
      q: "If I leave my job software, do my automations come with me?",
      a: [
        "Yes, for the most part. If Flow State has built your automations and you change software, the core workflow can stay the same. Flow State can change how it connects to the new software, with some fine-tuning. It won't cost what the original automations did.",
        "Where possible, Flow State likes to move a business onto the better system first, before building.",
        "Your data is a separate question. Move it with each software company's own export tools, and the new company's migration service. Don't build an automation to pull it out through the old software's API: Fergus, ServiceM8, Simpro, and AroFlo all forbid using their API to move you to a rival. Check how long you'll have, too.",
      ],
    },
    {
      q: "Can I automate without replacing my current software?",
      a: [
        "Yes, absolutely. If your software works in a web browser, and all the major job software does, it can be connected to an outside AI system. The difference is how fast it runs and how clunky it is.",
        "Flow State can set up a dedicated browser on an always-on computer or server. You tell your AI exactly what to do, and it opens the browser and does the same clicks and typing you would. Going through the API, straight into the back end, is faster and cleaner. But the browser route works for almost anything.",
        "One check first: some software companies' terms forbid bots that log in and act like a user, unless they've given permission. ServiceM8, Fergus, and Tradify's owner all say so. Flow State will check the terms for your software before building, and use the API wherever there is one.",
      ],
    },
    {
      q: "Simpro or Fergus for a trade business?",
      a: [
        "Flow State is biased here, because it knows how powerful AI is and thinks it's the future. So take this as Flow State's view.",
        "If you want raw power and deep AI, getting the system to do a lot of the work for you, Simpro is drastically better. It's significantly more expensive. It takes a lot to learn, and moving your team onto it is a big job. But the benefits are enormous. If you're planning to go all in on AI, Simpro is the obvious choice. With a larger team and office staff, it's the obvious choice too.",
        "If you just want some basic automations, Fergus can work, and it's much cheaper. Its API covers jobs, quotes, customers, and the calendar. Invoices are read-only, which is frustrating, so invoicing stays inside Fergus. For a smaller team that isn't going deep with AI, Fergus might be the way to go.",
        "On price, as at December 2026: Fergus's NZ page lists [Basic from $53 and Professional from $75 a month](https://fergus.com/nz/pricing/) (its Xero listing says these are NZD excluding tax). Simpro doesn't publish its NZ prices; you request a quote. My own estimate, not a Simpro figure, is that Simpro costs hundreds of dollars a month more than a plan like Fergus's for a smaller team, and can run to thousands more for a bigger one. The cost grows with your team.",
        "But the subscription isn't the whole cost. The expensive part of admin is people's time. Flow State's view: what AI can save you in staff time is far greater than the extra you pay for the bigger subscription. You're raising your software bill and cutting your labour bill by much more. It isn't about the figure at the bottom of the software invoice, so work out that balance on your own numbers.",
        "Setting it up takes a while. Once it's moving, though, it's incredible what AI can get done for a low cost.",
      ],
    },
    {
      q: "Where can I read what each product's own AI does?",
      a: [
        "Each of these is a separate read of that company's own pages. Last checked: 7 December 2026.",
        {
          list: [
            "[Fergus AI: what it does and what a trades office still does](/blog/fergus-ai-whats-still-manual/)",
            "[Simpro AI: what an electrical office should switch on first](/blog/simpro-ai-what-to-switch-on/)",
            "[ServiceM8 AI: what it does and what's still manual](/blog/servicem8-ai-whats-still-manual/)",
            "[Tradify AI: what it does and what a trades office still does](/blog/tradify-ai-whats-still-manual/)",
          ],
        },
      ],
    },
    {
      q: "Is NZ Trade Group's Katipolt worth it for an electrician?",
      a: [
        "This one is for electricians only, because Katipolt is NZ Trade Group's own job software for its electrical members. You can't buy it on its own. It comes with [NZ Trade Group membership, $250 + GST a month as at December 2026](https://nztradegroup.co.nz/member-benefits), along with the group's other member benefits.",
        "Flow State's advice: if you're not a member, Flow State wouldn't recommend Katipolt, because you'd be paying for it. If you are a member, or thinking of joining, use it. It comes with the package, the group has some real savings on offer, and they're a decent bunch.",
        "Just be aware it has no public API. Any AI you add would have to work through the browser, and NZ Trade Group publishes no terms for that, so ask them first.",
      ],
    },
    {
      q: "What do you make of Service Ninja for a business that's switching software?",
      a: [
        "If you're on Fergus, ServiceM8, or AroFlo and you're switching anyway, Flow State recommends Service Ninja, from what Flow State has seen of it so far. It's a cool option, really forward-thinking. There are pros and cons, though, and you should know both.",
        "Most job software was built before AI existed. Those companies are now trying to bolt AI onto big, old systems. Service Ninja is brand new, and it's built AI first. The founder runs his own electrical business, so he knows what makes job software good and what makes it annoying, and he's learned from their mistakes.",
        "The pros Flow State found on Service Ninja's own pages:",
        {
          list: [
            "AI is the core of it: forward an email and the job creates itself, or walk the site talking to your phone and get back a drafted quote and job brief.",
            "By default, messages are drafted and held for your approval before anything goes out.",
            "One published price, month to month: [$100 a month for the first user and $60 for each extra user, plus GST](https://serviceninja.co.nz/pricing/), as at December 2026.",
            "Its privacy policy says your data belongs to you, and you can ask for an export when you leave.",
          ],
        },
        "The cons Flow State found, which are mostly about being new:",
        {
          list: [
            "The company started in September 2025, and its iPhone app came out in November 2026.",
            "By its own account, it has one reference business, which is the founder's own. There are no independent reviews yet.",
            "It can cost more than what you're on now. Its own table puts 5 users at $340 a month, against $240 for Tradify Lite, both before GST, and ServiceM8 charges per business, not per user.",
            "Its terms of service aren't published yet. Its site says \"Our terms are being finalised.\" So nothing is in writing yet on uptime, liability, where your data is kept, or what happens if the company closes.",
            "Its site names two companies, Service Ninja Limited and DataN8 Limited, and doesn't say which one you'd sign up with.",
            "Its privacy policy doesn't say which AI provider it uses, or what happens to data sent to its AI features.",
            "It connects to Xero only, not MYOB or QuickBooks.",
            "Its founder says its AI-assistant connector (MCP) has over a hundred endpoints. That's his claim: no documentation is published. There's no published API yet either, so tools like n8n or Zapier have nothing to connect to.",
            "Moving your data in is a separate, paid service. It's a team of four, and there's no free trial: the way in is a demo or a call-back.",
            "Its own comparison pages, from August 2026, list things it hadn't built yet, including SMS, purchase orders, and supplier bills. Some may have shipped since.",
          ],
        },
        "You can do more with Simpro than with Service Ninja, no doubt about it. But if you're not already deep into another platform with your systems built on it, Flow State thinks Service Ninja is well worth a look.",
      ],
    },
  ],
  inShort:
    "Any job software can be automated, but how well depends on its API. Simpro gives automations the deepest access, ServiceM8 is the most open for smaller businesses, Fergus is open but has no instant alerts, and Tradify has no public API. Built-in AI only sees what's inside the software. Flow State's advice is to check the API, the plan, and the terms before you sign up, and to move your data with each company's own export tools.",
  faq: [
    {
      q: "Does AroFlo integrate with Xero?",
      a: "Yes. AroFlo connects to Xero, MYOB, QuickBooks, and Reckon. AroFlo is part of the Simpro Group. Flow State found no instant alerts in its API, and it's capped at 2,000 calls a day.",
    },
    {
      q: "How do I get an AroFlo API key?",
      a: "Ask AroFlo. API access has to be switched on for your account through a support request; you can't turn it on yourself. Flow State's advice is to ask about the 2,000-calls-a-day cap at the same time.",
    },
    {
      q: "Does Simpro own AroFlo?",
      a: "Yes. AroFlo, based in Melbourne, has been part of the Simpro Group since 2021. Flow State found that its API licence uses the same wording as Simpro's, including the clause that lets it cut off an outside tool it decides overlaps with its own products.",
    },
    {
      q: "Does WorkflowMAX have a public API?",
      a: "Yes, on its Pro and Advanced plans, with instant alerts for clients, jobs, quotes, and invoices. Its AI-assistant connector is on the Advanced plan. Flow State notes it's general job and time software for Xero users, not built for trades.",
    },
    {
      q: "Is Fergus finally getting AI and automation, and what will it do for me?",
      a: "Yes. Fergus Assistant launched in September 2026 and can set up jobs, plan the day, and build reports. Fergus also has an open API and an official AI-assistant connector. Flow State's caution: it has no instant alerts, and outside software can't create invoices.",
    },
    {
      q: "Can I bring my existing data when I change job software?",
      a: "Yes, through your old software's own export tools and the new company's migration service. Flow State's advice: don't pull it out through the old API, because Fergus, ServiceM8, Simpro, and AroFlo forbid using their API to move you to a rival.",
    },
  ],
  closing:
    "If you want to know what your job software can be connected to, [Flow State is happy to have a look](https://flowstate.net.nz/services/). A quick chat, no pitch deck.",
  figures: ["$53", "$75", "$250", "15%", "25%", "NZ$59", "$100", "$60", "$340", "$240"],
  image: {
    src: "/assets/blog/which-job-software-can-you-automate/hero.jpg",
    alt: "A man in a hi-vis top working at a laptop with three monitors on the desk, while another man stands beside him watching the screen",
    width: 1600,
    height: 1001,
  },
  claims: [
    "On 2026-12-07 a last-checked line was added to the intro, and a new section was added with links to the Fergus, Simpro, ServiceM8 and Tradify AI posts. Those links are not Jordan's sentences. The rest of the post is unchanged",
    "Every line of the post except one: Jordan's copy, docs/interviews/which-job-software-can-you-automate-answers-jordan.md (sent 2026-12-01), published as written apart from the cuts below; only formatting changed: the bold lead-ins in the choosing list (L60 to L63) and the bold labels of the comparison paragraphs (L71 to L79, made a list) and of the AI price list (L121 to L123) are plain text, since the renderer has no bold; cuts (Johan's rule: a wrong or unconfirmed minor line is cut, never rewritten, and listed for Jordan; details in docs/plans/2026-12-01-blog-post-4.md): (1) \"Its NZ pricing page lists the Open API as included\" (L34), as the page lists it among available integrations next to paid add-ons and never says included; (2) \"AroFlo's terms give you 180 days after you leave to export your data. Simpro's give you 30 days to get a backup.\" (L143), as AroFlo's 180 days is its help centre's data-retention period, not a terms export window, and the Simpro sentence can't stand without it; (3) the FAQ \"Does NextMinute have AI yet?\" (L221 to L223), as NextMinute's read-only AI-assistant connector is already live on its integrations page; (4) the words \"and Fergus AI\" from the Fergus FAQ answer (L231), as Fergus's help centre (help.fergus.com/en/articles/16935791, 13 Sept 2026) still lists Fergus AI as \"Coming soon\" and in beta; Fergus Assistant's September 2026 launch is in Fergus's 2026 release notes",
    "The one sentence that isn't Jordan's: \"So you know: Flow State has applied to Simpro's partner programme, which pays a fee for referrals.\" Added by Johan's decision (D60, 2026-12-01); its Fergus clause (\"is a Fergus referral partner\") was cut on 2026-12-02 (D63) after Jordan said Flow State is a Service Ninja referral partner, not a Fergus one, pending Ivan's confirmation. Facts: the Simpro partner application was submitted 2026-11-26 with no reply as at 2026-11-30, and Flow State chose Simpro's referral fee (D27) (docs/status.md, Focus 3)",
    "Byline, title and author bio: D46 (the bio in the copy, L243, matches it word for word)",
    "Flow State claims (its pick and views, the research it did, browser automation, moving automations to new software, checking terms before building): Jordan as co-founder, D48 (settled by Ivan 2026-11-30); no ServiceM8 or AroFlo build is implied (D59)",
    "Vendor facts (APIs, instant alerts, connectors, MCP, terms, data export, company facts): Jordan's research as sent (L30 to L48, L69 to L81, L143, L151, L159, L169 to L199, FAQ L209 to L235), each checked by an independent verifier against the vendor's own pages on 2026-12-01 (results in docs/plans/2026-12-01-blog-post-4.md)",
    "Prices and percentages (D45, other companies' published prices): Fergus Basic $53 and Professional $75 a month (fergus.com/nz/pricing, L161); NZ Trade Group membership $250 + GST a month (nztradegroup.co.nz/member-benefits, L169); Simpro Lightning 15% uplift through 31 May 2026 and 25% after (Simpro press release, L121); ServiceM8 Office Agent Pro NZ$59 a month (ServiceM8 support page, L122); Service Ninja $100 first user and $60 each extra user plus GST (serviceninja.co.nz/pricing, L185); Service Ninja's own table, 5 users $340 a month against $240 for Tradify Lite (L192)",
    "Hero photo: a real Flow State photo already on the homepage (public/assets/real/hero-home_01_16x10.jpg), reused until Jordan sends his own; Jordan's suggested hero (L14) isn't used, as no such photo exists; the people are not named in the alt",
  ],
};

export default post;
