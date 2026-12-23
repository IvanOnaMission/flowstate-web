import type { Post } from "@/lib/post-rules";

/**
 * Jordan's post, as he approved it on 2026-12-09 (docs/interviews/learn-ai-with-no-coding-background-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48); his own business data on D42 and D45. No hero photo yet.
 */
const post: Post = {
  slug: "learn-ai-with-no-coding-background",
  h1: "Can I learn AI and automation with no coding background?",
  metaTitle: "Can I Learn AI and Automation With No Coding Background?",
  description:
    "Can a tradie learn AI with no coding background? Jordan Statham, an electrician, not a developer, on how he taught himself, what it cost, and what went wrong.",
  card: "How a trade business owner with no coding background can learn AI and automation: how an electrician taught himself, how long it took, what it cost, and what went wrong.",
  author: "jordan",
  // Release date: provisional. If the release moves, change this line (and nothing else; leave `updated` out on a new post).
  published: "2026-12-10",
  intro:
    "I'm an electrician, not a developer, and the closest I've come to code is some PLC programming on industrial jobs years ago. This post is how I taught myself AI and automation anyway, built from the answers I wrote for a feature in [NZBusiness magazine's December 2026/January 2027 issue](https://nzbusiness.co.nz/?r3d=nzbusiness-december-2026-january-2027).",
  directAnswer:
    "Yes. I did it with no coding background, in my own electrical business. Flow State exists to help other trade owners past that same first hurdle. Claude Code does the building. I describe what I want in plain English, mostly by talking into it, and I check the result.",
  sections: [
    {
      q: "Can I learn AI without coding?",
      a: [
        "Yes. [Flow State's advice](/guides/where-to-start-with-ai/) to any trade owner is the same: you don't need to understand code. You need to understand your business, and you already do.",
        "To be fair about my starting point, I've always been proficient with computers and software, and I have a good technical understanding of machines. But the building is the AI's job. In my own electrical business, Claude Code writes the automations, and my job is to say what I want and check the result.",
      ],
    },
    {
      q: "Can a tradie with no coding background really build their own automations?",
      a: [
        "Yes, and I'm one example.",
        "Two years into my electrical business, I had five staff and zero systems, and it was a nightmare. I figured I either quit, or I systemised the business as much as I possibly could. I chose the second, and it turns out it's my favourite thing to do.",
        "For about five years I automated what I could by hand, copying code snippets and trying to get our software to talk to each other. There was plenty I couldn't do, so we paid a virtual assistant to cover it.",
        "I started with ChatGPT, the standard chatbot copy and paste that most people use. Around the start of 2026 I found Claude Code, and everything changed.",
        "The first thing I automated was that virtual assistant's 100 hours a month. It took me about four hours, and the virtual assistant's role is now automated. As at November 2026, my own electrical business runs 122 working systems.",
        "Most owners are at a loss on where to start, and getting them past that first hurdle is what Flow State was set up to do.",
      ],
    },
    {
      q: "How do I learn AI when I've had no formal training?",
      a: [
        "By using it on real work, every day. The more you use it, the more you'll get out of it. That's the only way I've learned.",
        "I also pick up techniques from other people online doing similar work, who post their code in GitHub repositories (\"repos\"). When someone has built something I like, I forward it to an inbox, and the AI in my own electrical business researches whether it's safe, secure, and worth adopting.",
        "Flow State's aim with an owner who wants to learn is the same: get them past the first hurdle, so they can carry on confidently themselves.",
      ],
    },
    {
      q: "Is AI automation hard to learn?",
      a: [
        "For me, there was one real hurdle. It was setting up a central \"brain\": one place where all the information in my electrical business lives, connected to every piece of software we use. Once that was in place, Claude and the AI community taught me the rest.",
        "I've also made some huge mistakes along the way, and some were costly. All of these happened in my own electrical business.",
        "A nightly backup [failed silently](/blog/when-automations-break-silently/) for 54 days before we noticed. Now every check we run has to shout when it fails, not just when it works.",
        "One of our content systems was built inside someone else's account. When they cancelled their subscription, it died overnight. Now everything runs on accounts we own and control.",
        "The AI once built an automation for a problem that didn't exist, because my office manager was already handling it in their inbox. Now the first question is always \"how does this work get done today?\"",
        "And the AI's instinct is to write software for everything. A lot of jobs just need an AI to make a sensible judgement call, which is far simpler and breaks less.",
        "Mistakes like these are why Flow State corrects an owner's business systems as well as setting up the automations.",
      ],
    },
    {
      q: "How long does it take to learn no-code AI?",
      a: [
        "For me, about ten months, flat out. As at November 2026, those ten months had been pretty much all I think about, from the minute I wake up to the minute I go to sleep, seven days a week, 16 hours a day. I like to say I take Sundays off, but I don't. I can control it all from my phone, which I do, on the couch.",
        "You don't have to go at that pace. Flow State's advice to an owner who feels too busy or too far behind is to start with one automation on your most time-consuming task. It will likely save you five hours a week.",
        "Use those five hours to learn more and build the next automation. That one saves more time again, which goes into the next one. That's how I've looked at it, and how I've done it.",
        "The end result is that my day-to-day workload in my electrical business is now about a fifth of what it was before I started.",
      ],
    },
    {
      q: "How do I use Claude AI as a complete beginner?",
      a: [
        "Get a paid version of ChatGPT, Claude, or Grok, and just start tinkering. Ask it what it can do for your business, and how others are using it. It will surprise you. That's the one thing Flow State would tell an owner to do this month.",
        "Here's one example from my own electrical business. This year I asked Claude to read every bill and payment for the past year, more than 3,000 of them. The first thing it found was that our text messages to clients were running about three messages long, and every extra message costs money.",
        "Trimming them down saves about $1,200 a year, and Claude made the change itself, in a few minutes.",
      ],
    },
    {
      q: "Is it worth getting a professional AI subscription and figuring it out myself first?",
      a: [
        "For me, yes. Even if the subscriptions went up five times, I'd still be paying for AI, because of how much it saves my electrical business.",
        "Here is what it has cost me, as at November 2026. A year ago it was one $35 ChatGPT subscription. It peaked at about NZ$1,430 a month while I was building flat out, and it's back to about NZ$530 a month now that most of it is built. Time was the bigger cost.",
        "The clearest payoff was marketing. In my electrical business, we were paying an agency about $2,000 a month for SEO and advertising. We cancelled in August and I handed the website over to AI. It now costs about $20 a month and an hour of my time.",
        "If you'd rather pay someone, be very cautious of \"AI agencies\". They're popping up like wildfire. Any kid with a computer can become competent with AI within six months, then happily sell you the dream of a fully automated business, at a huge cost.",
        "Without significant business knowledge and experience, they can crush your business by automating systems that should never have existed. I've seen it happen.",
        "Flow State offers two routes. It helps you get past the first hurdle, so you can carry on confidently yourself. Or, if you don't have the time or the willingness to learn, Flow State comes in and sets up the AI automations and corrects your business systems for you.",
      ],
    },
    {
      q: "Should we train staff to use AI, or to design and build it?",
      a: [
        "Flow State's advice is that you don't need your staff to learn AI. You can build it into the tools they already know.",
        "In my own electrical business, I learned first, and my team aren't teaching themselves AI. I tried a few times to get them using it directly, including a chat assistant. It didn't stick. They're busy on the tools, and a blank chat box isn't much use to an electrician up a ladder.",
        "What does work is building the AI into the software they already use. My office team already change job statuses in our job management software all day, so I put the automations behind those status changes. They click a status they already know, and the AI does the rest in the background.",
        "For example, it merges and tidies all the technicians' job notes before they go on an invoice. When a client accepts a quote, the job is set up automatically and the deposit invoice goes out on its own. The person who prices our jobs has an AI desk that edits the quotes.",
        "The closest my team come to using it directly is a regulations assistant they can ask on their phones. I'm an electrical inspector, and I built it because I was answering the same regulations questions over and over.",
        "We also keep human checkpoints. Someone in my office still checks every job before it's booked in, and every quote still comes to me to approve before it goes out.",
      ],
    },
    {
      q: "Am I too late to learn AI?",
      a: [
        "No. Flow State's view is that the tools are here now, and they're very attainable.",
        "Think of a good tradie moving from hand tools to power tools. He buys a few duds along the way, but before long he has the full kit and is smoking through work faster than the rest of the market. A business that stays on hand tools gets left behind.",
        "Start today.",
      ],
    },
    {
      q: "Is AI really for people like me who find it intimidating?",
      a: [
        "The skill that matters is knowing your business, and you already have it. I'm not a developer. I talk to it, it builds, and I check the result.",
        "Flow State's advice is to get your systems right before you automate anything. If there's an issue with the people or systems underneath, no amount of AI will fix it.",
      ],
    },
  ],
  inShort:
    "I learned AI and automation with no coding background, and a tradie who knows their business can too. In my own electrical business, I describe what I want in plain English, Claude Code builds it, and I check the result. It took me about ten months of very long days. Flow State's advice is to start with a paid AI subscription and one automation on your most time-consuming task, build the AI into tools your staff already use, and get your systems right first.",
  faq: [
    {
      q: "Do I need to know how to code to use Claude Code?",
      a: "No. I'm not a developer, and in my own electrical business Claude Code does the actual building. I describe what I want in plain English, mostly by talking into it, and check the result. Getting an owner through that first step is what Flow State was set up to do.",
    },
    {
      q: "How do I keep up with AI news?",
      a: "I forward what looks good to an inbox. When someone online has built something I like, the AI in my own electrical business researches whether it's safe, secure, and worth adopting.",
    },
    {
      q: "Do we need somebody technical in the business for this to work?",
      a: "In my own electrical business, that person is me. Any change to an automation comes back to me. If I were away for a month, the day-to-day would keep running, but nothing broken would get fixed and nothing new would get built. Any business adopting AI will face that weakness, and Flow State calls the person who covers it a competent operator.",
    },
    {
      q: "How do I learn n8n from scratch?",
      a: "Most of the core automations in my own electrical business run in n8n, on an always-on Mac mini in my office, connected to all our software and communication channels. Claude Code does the actual building, and most of my learning has come from using it every day on real work.",
    },
  ],
  closing:
    "If you want to work out where to start in your own trade business, [Flow State is happy to talk it through](https://flowstate.net.nz/services/).",
  figures: ["100 hours", "four hours", "122", "54 days", "ten months", "16 hours", "five hours", "a fifth", "3,000", "three messages", "$1,200", "$35", "NZ$1,430", "NZ$530", "$2,000", "$20", "six months", "five staff", "five years", "five times"],
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/learn-ai-with-no-coding-background-answers-jordan.md (his approved upload file, 2026-12-09), published as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; the direct answer (L26) loses its bold; the call-to-action line (L154) is the closing line; the schema blocks (L166 to L200) aren't pasted, as the page builds BlogPosting and FAQPage from the same data; no hero photo (L14 says \"to choose\"; none chosen, the SOP allows a post without one)",
    "Internal links added 2026-12-17 on existing words, for navigation only; the wording is unchanged",
    "Intro link to NZBusiness magazine's December 2026/January 2027 issue (https://nzbusiness.co.nz/?r3d=nzbusiness-december-2026-january-2027, L24): chosen by Jordan on 2026-12-09; that his answers were written for a feature in that issue is his own statement",
    "Byline, title and author bio: D46 (the bio in the copy, L160, matches it word for word); author photo: the one already on /about/ (Jordan asked for it, L9)",
    "Flow State claims (helping trade owners past the first hurdle, the two routes, correcting business systems as well as automating, advice on where to start, building AI into tools staff already use, the competent operator, the services link): Jordan as co-founder, D48 (settled by Ivan 2026-11-30); no Flow State price or Flow State result is stated",
    "Jordan's own business data, author's own business data under D45, named as his own electrical business, never a client (D42), source his approved post: five staff two years in (L38); about five years automating by hand (L40); the virtual assistant's 100 hours a month, automated in about four hours (L44); 122 working systems as at November 2026 (L44); a nightly backup that failed silently for 54 days (L62); about ten months, 16 hours a day, seven days a week (L74); workload now about a fifth of what it was (L80); more than 3,000 bills and payments read, texts running about three messages long, about $1,200 a year saved (L86, L88); his AI spend as at November 2026: one $35 ChatGPT subscription a year ago, a peak of about NZ$1,430 a month, about NZ$530 a month now (L94; corrected by Jordan on 2026-12-10, before publishing, from \"around $1,800\" and \"about $600\" in his saved copy to his bank-statement figures from Xero, so this post and /blog/what-ai-really-costs-a-month/ agree, D76); an agency at about $2,000 a month for SEO and advertising, cancelled in August, now about $20 a month and an hour of his time (L96)",
    "Jordan's own estimates and views, not Flow State results or prices: that one first automation on the most time-consuming task will likely save five hours a week (L76, his estimate from his own business); subscriptions going up five times (L92, hypothetical); that anyone can become competent with AI within six months (L98, his view of AI agencies)",
  ],
};

export default post;
