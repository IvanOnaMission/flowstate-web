import type { Post } from "@/lib/post-rules";

/**
 * Jordan's post, as he approved it on 2026-12-10 (docs/interviews/what-ai-really-costs-a-month-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48); his own bill on D42 and D45; other companies' plan prices on D45. No hero photo yet.
 */
const post: Post = {
  slug: "what-ai-really-costs-a-month",
  h1: "What does AI really cost a month to run in a small business?",
  metaTitle: "What Does AI Really Cost a Month for a Small Business?",
  description:
    "What does AI really cost a month? Jordan Statham's own bill, from about NZ$1,800 at the peak to NZ$600 now, and how Flow State keeps trade AI costs down.",
  card: "What AI really costs a month to run in a trade business: one owner's bill from NZ$1,800 at the peak to about NZ$600 now, the business plans compared, and how to keep tokens cheap.",
  author: "jordan",
  // Release date: provisional. If the release moves, change this line (and nothing else; leave `updated` out on a new post).
  published: "2026-12-10",
  updated: "2026-12-28",
  intro:
    "Most of what you'll read about AI costs is a price list. Here's what I actually pay for AI in my own heavily automated business, what it cost at the peak, and why it came down.",
  directAnswer:
    "Far less to run than to build. With all the supporting costs, my bill peaked at about NZ$1,800 a month while I built the automations that run my business, and now runs at about NZ$600. Flow State's view: a small trade business shouldn't need much more than NZ$400 a month.",
  sections: [
    {
      q: "How much do you actually pay for AI tools each month?",
      a: [
        "About NZ$600 a month now. At the peak, it was about NZ$1,800. Both include the supporting costs, not just the AI plans.",
        "I started on Claude's Max plan at NZ$173.91 a month. We dived straight in and hit the usage limits quickly, so I moved up to the top plan, which Anthropic now calls Ultra, at NZ$347.83 a month. Then we hit the limits on that too, so we added a second, and then a third. On top of that sat Claude's pay-as-you-go API (the way software, rather than a person, uses the AI) and a ChatGPT plan, for Codex, OpenAI's coding tool, which checks all our code. At the peak, in September 2026, the plans and the API came to about NZ$1,430 for the month. The supporting costs, like call transcription, an AI voice and the text messages our systems send, took it to about NZ$1,800.",
        "That was the build. We were building the automations that run my electrical business, and testing what this software could do for Flow State's clients. Building takes far more AI than running.",
        "At that level, I went and studied token economics: what you're actually paying for each time the AI reads and writes, and how to get more out of every dollar. Out of that came a set of tools and standards that I still use. Flow State builds them into its setups now.",
        "Today my setup runs on one Claude Ultra plan at NZ$347.83 a month, plus a ChatGPT plan at NZ$180.96 that reviews our code. That's about NZ$530 a month, or about NZ$600 with the supporting costs, and it's more than enough for a trade business that runs on automation. Flow State's view is that a small to medium business shouldn't need to spend much more than NZ$400 a month in total. My bill sits above that because I'm still building, and the ChatGPT plan is there to check new code.",
        "Those are the amounts on my own bank statements, in New Zealand dollars, up to November 2026. No GST was charged on them.",
        "For a team, Flow State recommends a business plan rather than personal ones. Your heaviest users get bigger seats, and everyone else gets a standard seat.",
      ],
    },
    {
      q: "Which AI services do you subscribe to?",
      a: [
        "A handful, because each one is good at something different. Flow State builds on Claude, and the rest fill gaps:",
        {
          list: [
            "Claude is the base everything runs on. Flow State uses Claude, and Claude Code for building. For business, it's the one we like best.",
            "ChatGPT is a good all-rounder, and good at making images. We also use its coding tool, Codex, to check the code Claude writes. Two models from two different companies are trained in different ways, so they spot different problems. Having one review the other cleans the code up.",
            "Jev, from TypeSafe AI, isn't a chat model. It picks from a set list of options, which makes it excellent for sorting and classifying.",
            "Grok is easy to set up and feels natural to use. Flow State can get a trade business up and running with AI agents quickly on it.",
            "Google's Veo makes video, and businesses can use it through Google Cloud and Google Workspace. Claude and ChatGPT can make decent animations, but they can't make video very well, and OpenAI shut down Sora, its video tool, in 2026.",
            "Suno makes music. It's niche, but it's my favourite piece of AI software.",
          ],
        },
        "Anthropic, the company behind Claude, [has said](https://claude.com/resources/articles/building-agents-with-skills-equipping-agents-for-specialized-work) it stopped building a separate agent for every job. Instead it gives one general agent skills, which are folders of files. That's how Flow State builds on Claude.",
        "Which one Flow State picks for a client depends on how comfortable the business is with technology. Claude is usually the main one, because we find it's excellent for business.",
      ],
    },
    {
      q: "How much does a business AI assistant cost in NZ?",
      a: [
        "Most of it is priced per seat, meaning per person, per month. These are the business plans from the three companies Flow State uses most in clients' businesses, from each company's own pricing page in December 2026:",
        "Claude (Anthropic): the Team plan is for 2 to 150 people. A standard seat is $25 a month, or $20 a month billed yearly. A premium seat, with five times the usage, is $125 a month, or $100 billed yearly. Enterprise is US$20 a seat a month billed yearly, for at least 20 seats, plus usage charged at API rates. [Claude's pricing page](https://claude.com/pricing) shows the Team prices in dollars without naming the currency, gives Enterprise in US dollars, and says its prices don't include applicable tax.",
        "ChatGPT (OpenAI): the Business plan starts at one seat and goes up to 200. A standard seat is US$25 a month, or US$20 billed yearly. A premium seat, with more usage and no five-hour limit, is US$125 a month, or US$100 billed yearly. Enterprise is priced by OpenAI's sales team. [OpenAI's Business plan page](https://help.openai.com/en/articles/8792828-chatgpt-business-overview) gives these prices in US dollars for most countries, and doesn't say whether GST is included.",
        "Grok (xAI): the Teams plan lets you mix seat types: Premium at $30 a seat a month, Super at $100, and Ultra at $200. Enterprise is priced by xAI's sales team. [Grok's pricing page](https://grok.com/pricing) doesn't say which currency the Teams prices are in, and says they don't include taxes.",
        "For most trade businesses, Flow State's advice is standard seats for most of the team and a premium seat for your heaviest users. Prices change often, so check the page before you buy.",
      ],
    },
    {
      q: "How much does ongoing maintenance on an AI automation really cost?",
      a: [
        "Very little, in AI spend. Flow State uses AI to write the code an automation runs on. Then it's tested, and tweaked until it works properly. Once it's set, it runs as ordinary code, not AI, so the ongoing AI cost is minimal.",
        "The real maintenance cost is people's time. Now and then a piece of software the automation connects to gets an update, or its servers go down, and part of [the automation stops working as it should](/blog/when-automations-break-silently/). Someone has to go in and sort it out. That's labour, not AI.",
      ],
    },
    {
      q: "What hidden AI costs do vendors leave off the front page?",
      a: [
        "API costs. Flow State has seen businesses hit with heavy API bills from other agencies. The API is the pay-as-you-go route, and it gets expensive.",
        "Flow State doesn't sell AI usage to anyone. We set each client up on their own business plan, with whichever company suits them, and help them choose. They pay for the subscription, so it's theirs. Flow State's job is to set it up, connect it to their business, build the automations, and show them how to use it. We're not charging anyone to use AI.",
      ],
    },
    {
      q: "How do I see what each automation spends on AI?",
      a: [
        "Start by knowing which kind it is. Flow State sorts what it builds into three kinds, and only two of them spend money on AI:",
        {
          list: [
            "A plain automation is built in code, and no AI runs when it does. Once it's built, it does the same job reliably every time, with no ongoing AI cost. The only running cost is the always-on computer or server it sits on. Flow State sets these up first for that reason.",
            "An automation with an AI step is mostly code. Partway through, it needs a little reasoning, so it calls the AI through the API, and the answer flows back into the code to finish the job. Each AI step typically costs cents.",
            "Working alongside AI is where you sit and drive the AI yourself, and it uses tools Flow State builds to connect it to your software. We call this augmentation. It runs on your business plan, and it's where the ongoing AI cost really is.",
          ],
        },
        "So for most automations the answer is nothing, or cents a run. For the ones with AI steps, Flow State sets a spending cap and keeps reports, so you can see what's firing and how often.",
      ],
    },
    {
      q: "Why did my Claude bill more than double?",
      a: [
        "It shouldn't, unless you expected it to. There are two ways to pay for AI, and they behave differently.",
        "A subscription, like a Claude or ChatGPT plan, gives you a set amount of use over roughly a week, and some plans also limit each five hours. It's usually the more economical way to pay. When the week resets, anything you didn't use is gone. Heavy users often kick off a few big jobs the day before the reset to use up what's left.",
        "Go past your limit and you can buy more, but it's expensive. A big bill usually means the plan was set to keep buying automatically after the limit. Normally it warns you as you get close, then stops. If you keep hitting the limit, adding seats to the plan gets you more use for less.",
        "The API is pay as you go. Unlike a subscription, it has no cap unless you set one: you pay for what you use. If your automations with AI steps fired twice as often in a busy week, the API bill doubles. This is the one that has really hurt people. A process gets set up without a limit, it loops, or nothing stops how often it calls the AI, and it keeps spending until someone notices.",
        "That's why setting usage caps is one of the first things Flow State does. If spending goes over the threshold, the automation stops and sends an alert. If that's unexpected, we look at the reports and find out why: something set up wrong, or firing too often. Set up that way from the start, your bill doesn't double by surprise.",
      ],
    },
    {
      q: "What works for cutting AI token costs?",
      a: [
        "You pay for AI in tokens, the small chunks of text it reads and writes. Flow State cuts the token bill three ways: keeping sessions short, picking the right model for each job, and setting how hard it thinks.",
        { h3: "Why does my AI session get more expensive the longer it runs?" },
        "Because the AI carries the whole session with it. The longer the session, the more it has to hold, and the worse it gets. An AI with a small, tidy session works at its best: the lowest cost and the best results. So don't let sessions grow past a certain size. I built a way for long jobs to carry on in a fresh, short session, so the work keeps going at the lowest cost without losing accuracy. Flow State can set the same up for clients.",
        { h3: "Which Claude model should I use for which job to keep costs down?" },
        "This is the biggest one. Each step up in model costs more for every token in and out. Here's how Flow State uses Claude's four:",
        {
          list: [
            "Haiku is the basic model, roughly where ChatGPT was when it first came out. It's cheap. It sorts things and rewrites text well, but it doesn't reason much.",
            "Sonnet is a step up, and costs a little more. It's not a heavy reasoner, but it's very good at set tasks: answering questions from a set of information, sorting, data entry, pulling data together, and light research. I use it for website chatbots and other agents that talk to customers.",
            "Opus reasons really well and does most of Flow State's actual work. Anything that needs a decent level of thought goes to Opus.",
            "Fable is Claude's most powerful model, with the best reasoning, and by far the most expensive. Flow State uses it sparingly, for the big picture.",
          ],
        },
        "On a complex build, Flow State does the brainstorm, the plan, and the build plan with Fable. Once the build starts, an Opus agent runs it, with Fable as its adviser. The Opus agent hands parts of the job to helper agents on Opus or Sonnet. The best thinking goes on working out the problem and the steps to solve it, and cheaper models do the work.",
        "Think of it like staff. You put your most capable, most experienced people in management and strategy. Further down, you have the people doing the work. Set your models up the same way. The mistake to avoid is a basic task, one a cheap model could do, being done by Opus or Fable.",
        { h3: "Does using a cheaper model hurt quality?" },
        "On the wrong job, yes. That's why the job decides the model. The same goes for effort level, the setting for how hard a model thinks. On low effort, it doesn't think as deeply about the problem and could miss things, but it's much cheaper to run. On high effort, it thinks hard about every step and checks for knock-on effects. That uses a lot more tokens and can drastically increase your bill.",
        "Flow State has spent many hours researching and testing models and effort levels against each other, so we know which mix works for which kind of project. We set it in the plan from the start, and adjust it as the project moves along.",
        "There's a limit to how far it's worth going, though. Each round of tuning saves less than the last. Say a project costs $200 in AI. A person might take a week and cost $2,000 to do the same work. At some point you stop worrying about tokens and get the job done. Flow State's advice: get it close from the start, then run with it.",
      ],
    },
    {
      q: "Can an AI agent run up a bill past the limit I set?",
      a: [
        "No, not if the limits are set correctly. When Flow State sets a business up, the guardrails go in so spending stops at a set amount. But they do have to be set up right.",
        "The other place people go wrong is giving the AI access to other accounts. It happened to me. We were making short videos for social media through Claude, and gave it access to our Google video account. We told it to top the account up as much as it needed to finish the project. But we hadn't set up another step correctly, and it went ahead with a whole lot of video projects we didn't want, not just the one we meant. It spent about $400 of video credits.",
        "In the scheme of things, that's a small number. But it was a lesson learned. Flow State's advice: if an AI can spend money in another account, put a limit on that account too.",
      ],
    },
  ],
  inShort:
    "Running AI in a trade business costs less than building with it. With all the supporting costs, my bill peaked at about NZ$1,800 a month during the build, and now runs at about NZ$600. Flow State keeps a business's AI costs down the same ways: short sessions, the right model and effort level for each job, and spending caps on anything that uses the API. Plain automations cost nothing in AI to run, and an AI step costs cents.",
  faq: [
    {
      q: "Do I keep paying for AI after the automation is built, or does it just run on my computer?",
      a: "For a plain automation, it just runs. Flow State uses AI to write the code, and once it's built, no AI runs when it does. The only ongoing cost is the always-on computer or server. Automations with an AI step pay a few cents each time that step runs.",
    },
    {
      q: "How much does the AI part of a simple n8n workflow cost to run?",
      a: "Typically cents a run. In the automations Flow State builds, the workflow is mostly code, and only the step that needs reasoning calls the AI. That one call is the AI cost.",
    },
    {
      q: "Does a ChatGPT or Claude subscription include API access?",
      a: "They're two different ways to pay. A subscription gives you a set amount of use, for you working with the AI. The API is pay as you go, for software using the AI, and it's billed separately. Flow State puts a spending cap on the API accounts it sets up.",
    },
    {
      q: "Can I cap my monthly spend?",
      a: "Yes. A subscription stops at its limit unless it's set to buy more automatically, so leave that off. On the API, set a usage cap. Flow State sets caps from the start, so an automation that goes over stops and sends an alert.",
    },
    {
      q: "Could an AI running in a loop run up a huge bill on a paid API?",
      a: "Yes, if nothing limits it. The API keeps charging for as long as the process keeps calling it. That's why Flow State sets a usage cap first: over the threshold, the automation stops and alerts us, and we find out why.",
    },
    {
      q: "Who pays for usage-based AI, and is there a cap?",
      a: "With Flow State, the client does, [on their own plan](/ai-automation-cost/), so it's theirs. Flow State doesn't resell AI usage. A subscription has usage limits. The API doesn't unless you set one, so Flow State sets one.",
    },
    {
      q: "Is one all-in-one AI subscription better than paying for several?",
      a: "Not always. Each AI service is good at different things. Flow State builds on Claude, uses ChatGPT for images and for checking code, and uses Google's Veo for video. Most businesses need one main plan, and add others only for a specific job.",
    },
  ],
  closing:
    "If you want to know what AI would cost to run in your business, [Flow State is happy to take a look](https://flowstate.net.nz/services/). A quick chat, no pitch deck.",
  figures: ["NZ$1,800", "NZ$600", "NZ$1,430", "NZ$173.91", "NZ$347.83", "NZ$180.96", "NZ$530", "NZ$400", "US$125", "US$100", "US$25", "US$20", "$125", "$100", "$25", "$30", "$200", "$2,000", "$400", "$20", "five times", "2 to 150", "at least 20 seats", "up to 200"],
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/what-ai-really-costs-a-month-answers-jordan.md (his approved upload file, 2026-12-10), published as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; the direct answer (L26) loses its bold; the bold lead-ins of the three lists (L48 to L53, L87 to L89, L117 to L120) and of five paragraphs (L63, L65, L67, L97, L101) are plain text, since the renderer has no bold; the three ### questions (L109, L113, L126) are H3 subheadings inside their section; the call-to-action line (L176) is the closing line; the schema blocks (L188 to L228) aren't pasted, as the page builds BlogPosting and FAQPage from the same data; no hero photo (L14 says \"to choose\"; none chosen, the SOP allows a post without one)",
    "Internal links added 2026-12-17 on existing words, for navigation only; the wording is unchanged",
    "Byline, title and author bio: D46 (the bio in the copy, L182, matches it word for word); author photo: the one already on /about/ (Jordan asked for it, L9)",
    "Jordan's own business data, author's own business data under D45, named as his own business, never a client (D42), source his own bank statements in New Zealand dollars up to November 2026, no GST charged (L40), by his ruling of 2026-12-10: Claude Max at NZ$173.91 a month (L32); Claude's top plan, Ultra, at NZ$347.83 a month (L32, L38); a ChatGPT plan at NZ$180.96 (L38); a peak of about NZ$1,430 for the month of September 2026, with a second and third top plan, the API and a ChatGPT plan (L6, L12, L26, L30, L32, L144); about NZ$530 a month now (L6, L12, L26, L30, L38, L144); with the supporting costs (call transcription, AI voice, Google's AI and text message credits), about NZ$1,800 at the peak and about NZ$600 now, by his ruling of 2026-12-27 (D86)",
    "Jordan's own figures from his interview, not Flow State prices or results: a project costing $200 in AI against a person taking a week at $2,000 (L132, an illustration); about $400 of video credits spent by the AI on the Google video account (L138, his own business)",
    "Flow State's view that a small to medium business shouldn't need to spend much more than NZ$400 a month in total on AI (L26, L38): Jordan as co-founder, D48; it is a guide to the client's own AI spend, paid by the client on its own plan (D06: \"client pays own hosting and AI costs\"), not a Flow State price or result",
    "Claude (Anthropic) business plans, from Claude's pricing page (https://claude.com/pricing, linked L63), December 2026, other companies' published prices under D45: Team plan for 2 to 150 people; standard seat $25 a month or $20 billed yearly; premium seat with five times the usage, $125 a month or $100 billed yearly; Enterprise US$20 a seat a month billed yearly, for at least 20 seats, plus usage at API rates; the page names no currency for Team and says prices exclude applicable tax (L63)",
    "ChatGPT (OpenAI) Business plan, from OpenAI's Business plan help page (https://help.openai.com/en/articles/8792828-chatgpt-business-overview, linked L65), read 2026-12-10, under D45: starts at one seat, up to 200; standard seat US$25 a month or US$20 billed yearly (\"For most countries, pricing (USD) is $25 per user per month if billed monthly and $20 per user per month if billed annually\"); premium seat with no five-hour limit US$125 a month or US$100 billed yearly; Enterprise by sales; no mention of GST (L65). Corrected by Jordan on 2026-12-10 from NZ$ prices that chatgpt.com/pricing didn't show (D76)",
    "Grok (xAI) Teams plan, from Grok's pricing page (https://grok.com/pricing, linked L67), December 2026, under D45: Premium $30 a seat a month, Super $100, Ultra $200; Enterprise by sales; the page names no currency and says taxes are excluded (L67)",
    "Anthropic's statement that it gives one general agent skills rather than building a separate agent per job: its own blog post, linked inline (https://claude.com/resources/articles/building-agents-with-skills-equipping-agents-for-specialized-work, L55)",
    "Third-party product facts stated by Jordan, not Flow State claims: what Claude, ChatGPT, Codex, Jev (TypeSafe AI), Grok, Google's Veo and Suno do (L48 to L53); OpenAI shut down Sora in 2026 (L52); Claude's four models, Haiku, Sonnet, Opus and Fable (L117 to L120); subscription limits reset roughly weekly, some also per five hours (L97)",
    "Flow State claims (builds on Claude with skills, picks the service by the client's comfort with technology, sorts builds into three kinds, sets spending caps and keeps reports, sets usage caps first with alerts, doesn't resell AI usage and sets clients up on their own business plans, recommends business plans with standard and premium seats, the token-cost tools and standards built into its setups, model and effort choice set in the plan, fresh short sessions, limits on any account an AI can spend in, having seen businesses hit with heavy API bills from other agencies (L79), many hours spent researching and testing models and effort levels (L130), getting a trade business running with AI agents quickly on Grok (L51), using ChatGPT for images and for checking code (L49, L174), showing clients how to use their plan (L81, kept as written by Jordan's ruling, D76), the services link): Jordan as co-founder, D48 (settled by Ivan 2026-11-30); D06 agrees that the client pays its own AI costs; no Flow State price or Flow State result is stated",
  ],
};

export default post;
