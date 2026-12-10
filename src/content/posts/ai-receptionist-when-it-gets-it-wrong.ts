import type { Post } from "@/lib/post-rules";

/**
 * Jordan's post, as he approved it on 2026-12-11 (docs/interviews/ai-receptionist-when-it-gets-it-wrong-answers-jordan.md).
 * Flow State lines rest on Jordan as co-founder (D48) and D46; his own business on D42 and D45. No hero photo yet.
 */
const post: Post = {
  slug: "ai-receptionist-when-it-gets-it-wrong",
  h1: "What happens when an AI receptionist gets a call wrong?",
  metaTitle: "What Happens When an AI Receptionist Gets a Call Wrong?",
  description:
    "A trade business's AI receptionist gets calls wrong. Jordan Statham shares mistakes from his electrical business and why Flow State keeps a person checking.",
  card: "What goes wrong when an AI answers a trade business's phone, what each mistake costs, and why Flow State keeps a person checking before a quote or booking goes out.",
  author: "jordan",
  published: "2026-12-11",
  intro:
    "An AI receptionist will get some calls wrong. I run one in my own electrical business, and Flow State sets them up for other trade businesses. Here is what goes wrong, what it costs, and how to keep the damage small.",
  directAnswer:
    "It depends on how much you let it do. Flow State recommends using it as a smart voicemail, where a mistake costs little because a person calls back. When it books jobs or gives advice, a mistake can cost a job, a client, or worse.",
  sections: [
    {
      q: "What happens if the AI receptionist gets something wrong?",
      a: [
        "Your business wears it. The [Commerce Commission](https://www.comcom.govt.nz/news-and-media/news-and-events/2026/commerce-commission-issues-ai-guidance-for-new-zealand-businesses/) put it plainly in November 2026: \"whether a decision is made by a person, an algorithm, or an AI system, the business remains accountable for the outcome\".",
        "In trades like electrical, plumbing, and gasfitting, that matters. Say your AI tells a caller to do something, they do it, and it causes property damage, an injury, or worse. Your business could be held liable for what the machine said.",
        "Here is a real one from my own electrical business. Our AI receptionist was set up to tell anyone who mentions a risk to life to hang up and call 111 straight away. A couple of urgent calls landed with it, because our after-hours staff were tied up on other urgent jobs. In both calls, the caller mentioned a possible electric shock.",
        "By then the system had been updated, and the model had changed without us touching it. The AI talked about safety and told them to turn off the main switch, which was good. But it did not tell them to hang up and call 111, which is what it had been told to do. We called both clients back soon after. Both jobs turned out to be safe. We have since changed the setup.",
        "It came out fine. But it shows how a small slip on a phone call can turn into a big one. That is why Flow State recommends using a phone AI as a much better version of voicemail. It takes the caller's details and what the job is about, and a person calls back. Keep it simple, and there is far less for it to get wrong.",
        "Big companies overseas have learned the same thing. Klarna said AI was doing the work of 700 staff, then [started hiring people again](https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396). Commonwealth Bank in Australia cut 45 call centre roles for a voice bot, then [reversed it](https://www.cyberdaily.au/digital-transformation/12531-cba-rolls-back-ai-related-job-cuts-following-union-and-worker-backlash). Taco Bell [slowed its voice AI](https://www.techspot.com/news/109248-taco-bell-slows-down-ai-drive-thru-push.html) at drive-throughs. People think it is novel, but most do not trust it to give good advice yet.",
      ],
    },
    {
      q: "What if the AI makes something up on a call?",
      a: [
        "It will, from time to time. These models make things up, and anyone who has used AI for a while has seen it. You can add as many guardrails as you like. They lower the risk. They do not remove it.",
        "The more you ask a phone AI to do, the easier it is for it to slip. And phone agents have a built-in weakness. To answer fast and keep costs down, they use smaller, quicker models. Those models have less reasoning power than the ones you might chat to on a screen. So they are even more likely to get a complex question wrong.",
        "That is why Flow State does not recommend a phone AI for anything more than a better voicemail. It takes a name and number, gives very basic information, and leaves the rest to a person.",
      ],
    },
    {
      q: "Why did the AI receptionist book a job without asking what the problem was?",
      a: [
        "It can definitely happen, and the more you let it do, the bigger the mistakes get. When I was first testing an AI receptionist in my own electrical business, I got it to do as much as possible. Callers could give it their details, and it would send them a quote automatically.",
        "Most of the time, it was really good. But when it got one wrong, the mistake could be a bad one. It could underquote the job, quote for the wrong thing, or set the client's expectations wrong. Then the technician turns up and finds the job is not what was quoted. Either you lose money, or the client gets let down. So I scaled it back to taking details.",
        "There is a second reason. A lot of people do not want to talk to a machine. When I read the transcripts of the calls that reach our AI, the same things come up again and again. People hang up. People get frustrated. People ask to talk to a person.",
        "Think about the last time you spoke to an AI agent. The first thought was probably \"this is cool\". Then you hit a snag, and it got annoying, because you knew you were talking to a machine that does not get people like a person does.",
        "Flow State's advice is to keep the communications for humans. There are many other jobs AI does far better, like the tedious work behind the scenes. More on that in [Is an AI receptionist any use to a tradie?](/ai-receptionist-for-tradies/)",
      ],
    },
    {
      q: "What happens when it does not understand someone?",
      a: [
        "This is what frustrates callers most. On a bad phone line, the AI cannot pick up the words, so it asks people to repeat themselves. In my own electrical business, when we see a frustrated caller in a transcript, we listen to the recording. It is usually a crackly line. That is not really the machine's fault, but the caller still pays for it.",
        "One of the funniest we have had: a caller rang in on a very crackly line and said, \"My first name's Paul.\" Our AI replied, \"Was that Bacon?\" Then it spelt it out: B, A, C, O, N. Paul got very frustrated.",
        "It is funny afterwards. It is not funny if you have just lost power, or you think something on site is unsafe. Then you do not want an AI that thinks your name is Bacon. You want a person who can help you right now.",
        "Flow State's view is that the technology is not there yet, and it may never get there. A phone AI has to answer fast, which limits how much thinking it can do. And on a bad line, it will keep making these mistakes.",
      ],
    },
    {
      q: "Will it turn down work I am not licensed for?",
      a: [
        "It can, if you set it up properly. In my own electrical business, the AI receptionist had a full knowledge base of exactly what we were and were not licensed to do. It could book jobs and give indicative prices. For common jobs, it could give the exact price. It could even send a quote based on the conversation.",
        "You can take it further. It can hold a register of what each technician is licensed for and how experienced they are, and book each job with the right person. From one call, it can write the quote, turn it into a job, and schedule it with the right technician. All of that is possible.",
        "You can also protect yourself a little. The quote can say it was based on the conversation, and you keep a record of the call. But think about the client. They talked to a robot, the robot sent a quote, and they accepted it. Then someone turns up and says, \"Sorry, our robot got it wrong.\" That is frustrating for them, especially if the price goes up.",
        "A person taking the call can get it wrong too. But usually an experienced person puts the quote together or checks it. So Flow State does not build a fully automatic process for quotes or bookings that go to a client. A person checks them first. AI can do most of the work. Flow State just wouldn't build it without human checkpoints.",
      ],
    },
    {
      q: "What happens if the agent gets a booking wrong or sends the wrong van?",
      a: [
        "It can happen. The code in an automation does the same thing every time. Give it the same inputs and you get the same outputs. The AI step does not work that way. Even the best models will not give you the exact same answer each time.",
        "You can test this yourself. Open three new ChatGPT windows and ask the same question in each. The answers will be similar, but not the same. Ask it for the same picture twice, and you get two slightly different pictures. Phone calls are even more varied: tone, line quality, and accents all change from one caller to the next.",
        "So what does the wrong van cost? Say you charge your technician out at $120 an hour. They drive to site, look at the job, and find they have the wrong gear. That is unbilled time. Maybe they go to the wholesaler. Maybe you book a return visit. The wrong materials go back and get credited, which is more admin. Then you rebook the right person with the right materials. That job probably makes a loss, and the client is unhappy.",
        "Now weigh it up. Say full automation saves you 15 minutes of admin to schedule that job. Is 15 minutes worth a lost job and an unhappy client? Flow State's view is no. Let the AI do most of the work, then have an experienced person check it. That might take five minutes, and it cuts your risk right down.",
      ],
    },
    {
      q: "What happens to a lead if the AI crashes halfway through a call?",
      a: [
        "It depends on how it is set up. In my own electrical business, calls come through our own internet phone system. The recording goes to an always-on computer, which turns it into text and emails a summary to our office administrator. If the caller gave all their details, automations add them to our client records and our job software.",
        "If the call cuts off halfway, the office administrator still gets the email. It has the caller's number, and the summary says it looks like the call got cut off and they should call back. Even if the caller only said a couple of words, we still get their number.",
        "This happens all the time. In my own electrical business, a good half of callers hang up once they realise they are talking to an AI. Far fewer hang up when a person answers. That is another reason Flow State recommends the AI as the backup, not the first voice a caller hears. Set up like this, no lead is lost. The worst case is a phone number, and you call them back for the rest.",
      ],
    },
    {
      q: "Is an AI receptionist safe to leave unattended?",
      a: [
        "Not in Flow State's view. Even if you build it right, with every guardrail in place and a lean set of information about your business, there is always a chance it gets something wrong.",
        "So use the technology. It is useful for website chat, and for voice agents when people call through. But do not let it run the whole process with nobody checking. There are too many variables, and the risk is unhappy clients and lost profit.",
      ],
    },
  ],
  inShort:
    "An AI receptionist will get some calls wrong, and your business is accountable for what it says. Kept to a smart voicemail, its mistakes are small, because a person calls back. Flow State recommends a person checks every quote and booking before it goes out.",
  faq: [
    {
      q: "What happens if the AI gets a call wrong?",
      a: "Your business is accountable for what it said. If it is only taking details, the cost is small, because a person calls back. If it booked a job or gave advice, it can mean a wasted visit, a loss on the job, or an unhappy client. Flow State has a person check quotes and bookings before they go out.",
    },
    {
      q: "What does the AI do when a caller won't leave a number?",
      a: "In the setup I run in my own electrical business, the summary email still carries the number the caller rang from. Even if they hang up after a couple of words, someone can call them back for the rest. Flow State recommends setting it up this way, so no lead is lost.",
    },
    {
      q: "What happens with edge cases or unhappy callers when AI answers?",
      a: "That is where a phone AI is weakest. Callers on a bad line, or with an urgent problem, get frustrated fast. Flow State's advice is to keep the AI to taking details and have a person call back.",
    },
    {
      q: "What happens if the AI cannot answer a caller's question?",
      a: "In the setups Flow State recommends, it takes the caller's name, number, and what the job is about, gives only very basic information, and a person calls back.",
    },
    {
      q: "Why do so few New Zealand businesses let AI talk to their customers?",
      a: "Flow State sees two good reasons to hold back. The business is accountable for whatever its AI says, which is a real risk in the trades. And many callers do not trust an AI yet, so they hang up or ask for a person.",
    },
  ],
  closing:
    "If you want every call caught, with a person still doing the talking, [Flow State is happy to have a look](/services/). A quick chat, no pitch deck.",
  figures: ["$120"],
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/ai-receptionist-when-it-gets-it-wrong-answers-jordan.md (his approved upload file, 2026-12-11, as corrected by him the same day: L80, L108), published as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; the direct answer (L26) loses its bold, since the renderer has no bold; the two links to flowstate.net.nz (L60, L132) are written as site paths (/ai-receptionist-for-tradies/, /services/); the call-to-action line (L132) is the closing line; the schema blocks (L144 to L180) aren't pasted, as the page builds BlogPosting and FAQPage from the same data; no hero photo (L14 says \"to choose\"; none chosen, the SOP allows a post without one and the page uses the site image for link previews)",
    "Byline, title and author bio: D46 (the bio in the copy, L138, matches it word for word); author photo: the one already on /about/ (L9)",
    "Jordan's own electrical business, named as his own, never a client (D42), its data under D45: the AI receptionist told to send anyone mentioning a risk to life to 111, the two urgent after-hours calls mentioning a possible electric shock where it said to turn off the main switch but not to hang up and call 111, both called back, both safe, setup since changed (L34 to L36); his first test, where it sent quotes automatically, then scaled back to taking details (L52 to L54); transcripts of callers hanging up, getting frustrated or asking for a person (L56); crackly lines and the \"Was that Bacon?\" call (L64 to L66); its knowledge base of what the business was and was not licensed to do, indicative and exact prices, quotes from the conversation (L74); the call flow through its own internet phone system, an always-on computer, a summary email to the office administrator, automations into client records and job software (L94 to L96, L118); a good half of callers hanging up once they realise it is an AI (L98)",
    "$120 an hour charge-out rate, 15 minutes of admin saved and five minutes to check (L88, L90): Jordan's illustration (\"Say you charge...\", \"Say full automation saves...\"), not a Flow State price or result (D06, D45)",
    "Commerce Commission, November 2026, \"whether a decision is made by a person, an algorithm, or an AI system, the business remains accountable for the outcome\" (L30): its own guidance page, linked inline",
    "Klarna (AI doing the work of 700 staff, then hiring people again), Commonwealth Bank (45 call centre roles cut for a voice bot, then reversed) and Taco Bell (slowed its drive-through voice AI) (L40): third-party news reports, each linked inline",
    "Third-party technology facts stated by Jordan, not Flow State claims: AI models make things up; guardrails lower the risk but don't remove it; phone agents use smaller, quicker models; the AI step doesn't give the same answer each time, unlike code (L44 to L46, L84 to L86)",
    "Flow State claims (sets AI receptionists up for other trade businesses, L24, as D46 allows; recommends a phone AI only as a smart voicemail that takes details for a person to call back, L26, L38, L48, L98, L122, L126; advises keeping communications for humans, L60; doesn't build a fully automatic process for quotes or bookings that go to a client, a person checks them first, L80, L90, L108, L114; written messages are left out on Jordan's ruling, so it doesn't contradict D25(a) and (e) (D78); the technology is not there yet, L70; not safe to leave unattended, L102): Jordan as co-founder, D48",
    "D30: a further December new page over the cap of four, an exception on Jordan's ruling of 2026-12-11 (D78)",
  ],
};

export default post;
