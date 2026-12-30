import type { Post } from "@/lib/post-rules";

/**
 * Jordan's post, as he approved it on 2026-12-11 (docs/interviews/ai-running-a-trade-business-office-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48); his own business on D42 and D45. Goes out in the 2026-12-14 Weekly release, an exception to D30 by Jordan's choice. No hero photo yet.
 */
const post: Post = {
  slug: "ai-running-a-trade-business-office",
  h1: "How does a trade business run its office with AI?",
  metaTitle: "How Does a Trade Business Run Its Whole Office With AI?",
  description:
    "Jordan Statham's electrical business runs its office on AI and automation. See what works, where it hurts, and where Flow State starts for trade businesses.",
  card: "What it looks like when a trade business runs its office on AI and automation, what each kind of system does, where it hurts, and where Flow State starts.",
  author: "jordan",
  published: "2026-12-14",
  intro:
    "I've put as much of my own electrical business's office into AI and automation as I can. It's the biggest business change I've ever made. Here's what that looks like for a trade business, what works, and where it hurts.",
  directAnswer:
    "Flow State builds code-based automations for repeat office work, uses AI for thinking jobs, and keeps people at the checkpoints. The code does most of the work, like data entry and invoicing. Flow State starts with the biggest time sink, often quoting, then builds out from there.",
  sections: [
    {
      q: "What does it look like when a contractor puts the whole back office inside AI?",
      a: [
        "It looks like extreme efficiency. In my own electrical business, we've taken it as far as it goes. We use the business as a test bed, to find out what works and what's worth the most.",
        "We started with a list ranked by impact. The core problems came first, and fixing them freed up a big chunk of time every week. That time went straight back into building more automations. Flow State's advice is to start the same way: rank the problems, and fix the biggest first.",
        "In my own electrical business, there were 122 working systems as at November 2026, going by Flow State's count. Many of them are small, and each of those saves five minutes here and five minutes there. Add that up across a lot of small processes, and it's an enormous gain.",
        "Then everything else moves. Quotes go out much faster, so more of them get accepted, and more work comes in for the team. Then the limit becomes leads, so we use AI for our marketing, and to get found on Google and in AI answers. Then the limit becomes people on the tools. At that point, price is the dial. Raise it to control how much forward work you take on, or hire more staff.",
        "In the office, our office administrator spends far less time on menial tasks. She does more client outreach and has more real conversations, which builds rapport with clients.",
        "For the owner, it's time back to grow the business. For the staff, it's fewer headaches and no more menial data entry, so they get to do the work they actually like. Clients get faster, smoother service. Feedback is collected automatically at the end of each job, which brings in more Google reviews.",
        "The way I put it: we were doing well before, we were jogging. Now we've hit our stride.",
      ],
    },
    {
      q: "How many AI systems does it take to run a trade business's office?",
      a: [
        "It depends on how much of the office you want it to run. Flow State's rough guide is 30 to 50 automations to cover the core processes, the big time sinks every business has. Covering every part of the office takes well over a hundred.",
        "Complexity changes the number too. A business with a wide mix of work, several admin staff, and a management layer needs far more than one with an office administrator and a crew of technicians. So it depends on your type of work, how your office is set up, and how deep you want to go. Flow State works the number out for each business.",
      ],
    },
    {
      q: "What does each AI system in a trade business actually do?",
      a: [
        "There are three kinds, and Flow State picks the one that fits the task.",
        "Automation. Code that does one specific job and takes the manual work out of a step. AI helps write the code, but the code does the work. Take invoicing. Your admin person reads the job notes the team left, rewrites them so they look presentable, takes out what the client doesn't need to read, and works out sundries, mileage, labour, and any urgent fees. An automation can do all of that. One click to close out the job, and the automation handles the rest.",
        "Quoting, job management, invoicing, and feedback all have manual steps like that. Automate each one, keep a person at the checkpoints, and the machine does most of the work.",
        "Augmentation. For work that needs thought or experience, where the same input doesn't always give the same output. You work in an AI session that has your data and the tools to do the job. It does the steps and asks you questions, and you steer it from your own knowledge and experience. This is where the reasoning in these models really earns its keep.",
        "Hybrid. A fully automatic automation, written in code, with an AI thinking step in the middle. Nobody talks to the AI. The code hands it a question, the AI reasons out what the answer should be, and the code carries on to the end result.",
      ],
    },
    {
      q: "How did a tradie set AI up in their own company?",
      a: [
        "I've always been into computers and software. In my own electrical business, I spent years before AI came along building automations by hand: linking different software, passing information between them, and stitching together rough bits of code. Systems will set you free, and in my own electrical business we'd already automated a good part of the work that way.",
        "The limit was time. Each automation took so long to build that I only did the most important ones. The rest weren't worth my time.",
        "AI changed that. It writes the code far faster, so I can build far more automations, tailor them, and take on more complex ones. Since then, it has taken over my life. I think about it from the moment I wake up to the moment I go to sleep.",
        "The first thing I automated once AI came along was a whole job. In my own electrical business, we had a virtual assistant in the Philippines doing our manual data entry. She was cost effective: about $5 an hour, for about 100 hours a month, so about $500 a month. Because of the time zones, she worked overnight, and the day's data was entered by morning.",
        "Once AI brought the cost of building automations right down, I automated her entire job in half a day on a weekend. The automations do it faster, make fewer mistakes, and cost a fraction of what she did, even at that rate. There's no training, and no retraining if someone leaves. It runs all the time, and deals with things the moment they come in.",
        "From there, it snowballed. Time saved went into building more automations, which saved more time to build more. Now nearly every system in my business has an automated step. Anything that doesn't need complex thought is fully automatic, and the steps that do are augmented. Flow State follows the same order for other businesses: the job that eats the most hours goes first.",
      ],
    },
    {
      q: "What can a tradie automate with AI?",
      a: [
        "Pretty much anything done at a computer. If you or your admin person do it on a screen, it can be automated. Flow State starts with the simple data entry that takes the most hours out of your week.",
        "Here's what most people get wrong. They think AI runs the automations. Mostly, it doesn't. AI helps write the code, and the code does the work. AI only comes in for steps that need thinking or reasoning, and for augmentation, where you work alongside it.",
        "That matters for cost. A code-based automation doesn't run up an AI bill, because it isn't using AI tokens (the small chunks of text AI companies charge by). Once it's built, it's built. The running cost is keeping a computer or a cloud server going. So it's mostly an upfront cost, then it's yours, running in the background.",
      ],
    },
    {
      q: "How are you using AI to save time on admin without replacing staff?",
      a: [
        "It makes the admin staff you already have faster. In the businesses Flow State has put these systems into, it takes load off staff who were already overloaded. They get time back for the things that get forgotten, which are usually the things that move a business forward. They spend more time on the phone with clients, building relationships.",
        "Flow State isn't seeing job losses. It's seeing people with more time to grow the business.",
        "That may change. Once AI is everywhere, there will be job losses. My own business is one example already: the virtual assistant's role is gone, because her whole workload was automated. Virtual assistant work will be hit hard.",
        "But adoption is slow. A lot of people are new to AI or don't trust it, and some companies ban it outright, which I think is insane. While that's the case, the businesses that adopt it won't cut jobs. They'll get the same jobs done faster, and grow.",
        "Take quoting. Speed it up for your estimators and they get more quotes out. Faster quotes are more likely to be accepted, so more work comes in. Then leads become the limit, and Flow State can fix the marketing too. Your estimators still have full-time jobs, because they're processing more quotes. Then the limit is people on the tools, and you either raise your prices or hire.",
      ],
    },
    {
      q: "Which AI systems should a trade business set up first?",
      a: [
        "Whatever eats the most time. In bigger businesses with estimators, that's usually quoting. Estimators are a big overhead, and you need years in the trade to price work well. So Flow State focuses on quoting first there, with augmentation that lets each estimator get far more quotes out.",
        "After that, it depends on where your overhead sits and what will make the biggest difference.",
        "My own business went the same way. My time mattered most, so I started with quoting automations that sped me up. Once my tedious work was automated, I moved to the office. Now our office administrator has a lot more time for other work, and our estimator uses the same tools to get far more quotes out. Then it's the other staff's workflows. You can keep going. Start with the biggest impact, but everything you speed up makes a difference.",
      ],
    },
    {
      q: "Where does AI actually win for trade businesses, and where does it hurt?",
      a: [
        "Where it hurts. In Flow State's experience, voice agents cause the most frustration. There's more on that in [Is an AI receptionist any use to a tradie?](/ai-receptionist-for-tradies/)",
        "Beyond that, it hurts when the people selling it have never built it into a real business. The technology is new, and plenty of AI agencies haven't hit the pitfalls yet. Flow State has seen them charge a lot and deliver systems that were never going to work. Some automate processes that shouldn't exist in the first place. You only learn that by running a trade business. In my own business, we've built, tested, thrown away, and reworked a lot of systems to learn what's worth having.",
        "The most common failure Flow State sees is simple. A system goes in, it doesn't work the way staff want, and they stop using it. Then you've paid a lot for something nobody uses. So get the core of it right before it goes live, and tell staff to expect a teething period and stick with it. Flow State tests every system it deploys and gets the core right first.",
        "AI built into your job management software is a different case. Flow State has found it's built the same way for every business, so it can't fit yours the way a custom setup does. It works in some cases, but it isn't shaped around how you work. More on that in [built-in AI against connected AI](/built-in-ai-vs-connected-ai/).",
        "Where it wins. Nearly everywhere else, when it's built for your business and solving your real problems. I've seen that in my own business, and Flow State has seen it in other businesses it has set systems up in. Done right, it makes a huge difference to your workflow and how efficiently the business runs.",
      ],
    },
    {
      q: "Is AI automation worth it for a one-person trade business?",
      a: [
        "Yes, but the upfront cost may put you off. AI can't speed up your tools work. It can speed up all the admin around it.",
        "The best value for a one-person business is for Flow State to set up what it calls the initial brain, then get you started on it, so you learn the rest yourself. That's how you get the most for your money.",
        "Bigger businesses get more back, because the systems scale. Automations for a one-person business help one person. The same kind of automations in a business with five admin staff help five times over, or more. So the return is much bigger for a larger business.",
        "Here's an example. Flow State set up an assistant for a one-person electrical business. It's AI sessions that start up on their own, connected to everything, and the owner just talks to it on the phone while they work, with headphones in.",
        "Say a work order comes in from a property manager. Normally, they'd sort it out at night, or type it into their job software on their phone between jobs. Now the assistant does it. It can load the job into [Fergus](/fergus-automation/), order the materials from the wholesaler by email and get them delivered to site, and schedule the job into a free gap in the day. It can load the tenant details so they know who to call on the way, text and email everyone that it's in hand, and move the job along on the property manager's online platform. It can handle scheduling and invoicing, and can tell them exactly when a job is booked in.",
        "It's like having a full-time office administrator you can call and talk to. So yes, it's [worth it](/blog/is-ai-worth-it-for-trades/) for a one-person business. It comes down to how much you want to spend.",
      ],
    },
    {
      q: "Why does everyone say AI is rubbish when some businesses get so much out of it?",
      a: [
        "Flow State's view is that it's a knowledge problem. Most people's experience of AI is a chat window that knows nothing about them and can't produce any work. The free ChatGPT on your phone isn't connected to anything. At most, it has a basic memory.",
        "So they paste in an email and ask it to write a reply. The reply is okay, but it's not what they'd send, because it has none of the context. They decide AI is rubbish and put it down.",
        "A properly set-up system is different. It's connected to all your software and email, and to a knowledge base about your business. It has read the emails and texts you've sent before, so it knows how you talk to people. It remembers everything you've told it.",
        "You don't paste anything in. You say, \"I've got an email from this person, can you draft a reply?\" It finds the email, finds everything else about that job, checks the client's file and how you've dealt with them before, and writes the reply in your voice. It can pull in answers from other places, including the web. Once it has explained the draft to you, it can send it.",
        "So if you tried AI once and it didn't work, it wasn't set up the way you'd want it to work. It's a setup problem, not an AI problem.",
      ],
    },
  ],
  inShort:
    "Running a trade business's office with AI comes down to code-based automations for the repeat work, AI for the jobs that need thinking, and people at the checkpoints. Flow State starts with the biggest time sink, often quoting, and builds out from there. The small wins stack up: faster quotes, more work won, less data entry, and more time with clients.",
  faq: [
    {
      q: "What AI is actually working for contractors right now?",
      a: "From my own electrical business and the businesses Flow State has set systems up in, code-based automation of the repeat admin works best: data entry, invoicing, and collecting feedback. So does AI that helps estimators get quotes out faster. What works least well is voice agents. AI built into job software works in some cases, but it's built the same way for every business, so it can't fit yours the way a custom setup does.",
    },
    {
      q: "Can AI really take over most of an owner's office work?",
      a: "Most of it, yes. In my own electrical business, anything that doesn't need complex thought is now automatic, and the rest is done by AI working alongside a person. Flow State keeps a person at the checkpoints that matter.",
    },
    {
      q: "How are tradies using AI?",
      a: "In my own business and the ones Flow State works with, it is mostly the office work around the job. Flow State can build automations for quoting, job set-up, invoicing, feedback and reviews, and marketing. It has also set up an assistant that handles work orders, scheduling, and client updates by voice.",
    },
    {
      q: "What are the top ten uses for AI in a trades business?",
      a: "Ten that Flow State can build: quoting, invoicing, setting up jobs from work orders, scheduling, ordering materials, updating clients and tenants, collecting feedback and Google reviews, marketing and getting found online, drafting emails in your voice, and data entry between systems.",
    },
    {
      q: "What's the most useful AI tool for a tradie?",
      a: "There isn't one tool. In Flow State's view, the most useful thing is an assistant connected to your own software, email, and knowledge base, so it knows your business and can do the work. A chat window that knows nothing about you can't do much for you.",
    },
    {
      q: "Can AI do more for a tradie than write emails and replace Google?",
      a: "Much more. Connected to your software, it can set up jobs, order materials, schedule work, prepare invoices, and collect feedback. Flow State builds code where it can, and uses AI where a step needs thinking or where you want an assistant working with you.",
    },
    {
      q: "Admin tasks are beating me down. Is there a better way?",
      a: "Yes. Flow State starts with the admin that eats the most hours in your week and automates it, then moves on to the next. Each small automation saves a few minutes, and together they give you back a lot of your week.",
    },
  ],
  closing:
    "If you want to see where the hours go in your office, [Flow State is happy to have a look](/services/). A quick chat, no pitch deck.",
  figures: ["$5", "$500"],
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/ai-running-a-trade-business-office-answers-jordan.md (his approved upload file, 2026-12-11, as corrected by him the same day: L112, L120, L150), published as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; the direct answer (L26) and the lead-in words \"Automation.\", \"Augmentation.\" and \"Hybrid.\" (L54, L58, L60) and \"Where it hurts.\" and \"Where it wins.\" (L106, L114) lose their bold, since the renderer has no bold; the four links to flowstate.net.nz (L106, L112, L126, L176) are written as site paths (/ai-receptionist-for-tradies/, /built-in-ai-vs-connected-ai/, /fergus-automation/, /services/); the call-to-action line under the last FAQ answer (L176) is the closing line; the schema blocks (L184 to L278) aren't pasted, as the page builds BlogPosting and FAQPage from the same data; PUBLISH_DATE (L10) is 2026-12-14 and updated (L11) stays empty; no hero photo (L14 says \"to choose\"; none chosen, the SOP allows a post without one and the page uses the site image for link previews)",
    "Internal links added 2026-12-17 on existing words, for navigation only; the wording is unchanged",
    "Byline, title and author bio: D46 (the bio in the copy, L182, matches it word for word); author photo: the one already on /about/ (L9)",
    "Jordan's own electrical business, named as his own, never a client (D42), its data under D45: used as a test bed, problems ranked by impact, time saved put into more automations (L30 to L32); 122 working systems as at November 2026, by Flow State's count, many of them small (L34); quotes out faster and more accepted, AI used for its marketing and to get found on Google and in AI answers, then people on the tools as the limit (L36); its office administrator spending less time on menial tasks and more on client outreach (L38); feedback collected automatically at the end of each job, bringing in more Google reviews (L40); years of automations built by hand before AI, then built far faster with AI (L64 to L68); nearly every system with an automated step (L74); quoting automated first, then the office, with its estimator using the same tools (L102); systems built, tested, thrown away and reworked (L108); anything that doesn't need complex thought now automatic (L154)",
    "$5 an hour, for about 100 hours a month, so about $500 a month (L70): the author's own business data, what its former virtual assistant in the Philippines cost (D45), not a Flow State price or result (D06); her job automated in half a day on a weekend, and the role gone (L70 to L72, L90)",
    "\"five minutes here and five minutes there\" (L34) and \"five admin staff help five times over\" (L122): Jordan's illustrations, not Flow State results (D45)",
    "Flow State claims (code-based automations for repeat office work, AI for thinking jobs, people at the checkpoints, starting with the biggest time sink, often quoting, L26, L98, L144; advice to rank the problems and fix the biggest first, L32; a rough guide of 30 to 50 automations for the core processes and well over a hundred for every part of the office, worked out for each business, L46 to L48 (the numbers rest on D48 alone; working it out per business matches D54(a)); the three kinds of system, L52 to L60; the same order for other businesses, L74, L78; not seeing job losses in the businesses it has put systems into, L86 to L88; can fix the marketing too, L94, as D59(a); voice agents cause the most frustration, L106, as D46; agencies seen charging a lot for systems that were never going to work, L108; tests every system it deploys, L110, as D25(d); AI built into job software is built the same way for every business, so it can't fit yours the way a custom setup does, L112, L150, worded as how the setup differs, as D54(b) asks; the initial brain for a one-person business, which Flow State gets the owner started on, L120: it describes getting an owner started, not a training session, so it doesn't conflict with D41 (the same reading as D75 and D76); the assistant it set up for a one-person electrical business, unnamed, which can load a job into Fergus, order materials, schedule, update tenants and the property manager's platform and invoice, L124 to L128; a properly set-up system is connected to the business's software, email and knowledge base and has read its past emails and texts, L136, as D25(g) and D54(b); it drafts a reply in the owner's voice and sends it once it has explained the draft, L138, as D25(a); the ten uses it can build, L162): Jordan as co-founder, D48",
    "A code-based automation runs on a computer or cloud server, so it's mostly an upfront cost, then it's yours (L82): consistent with D06 (the client pays its own hosting and AI costs) and D39 (it runs on the client's own accounts, so the client owns it)",
    "Third-party technology facts stated by Jordan, not Flow State claims: AI companies charge by tokens (L82); the free ChatGPT on a phone isn't connected to anything and has at most a basic memory (L132)",
    "D30: an exception. December is already over the cap of four new pages; Jordan chose to publish it in the 2026-12-14 Weekly release anyway (2026-12-11, after first choosing January)",
  ],
};

export default post;
