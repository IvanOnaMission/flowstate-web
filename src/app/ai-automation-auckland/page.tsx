import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Backlog row 12, approved by Ivan (D56). Brief: docs/briefs/ai-automation-auckland.md.
// Claims: Auckland base and Ivan building the systems (as on /ai-for-electricians/), D13 "10+ clients",
// D28 whole of NZ, D42 + D12 + D24 + D54(c) Jordan's own Auckland electrical business (never "a client",
// no "95%"), D54(a) how it works, D54(b) built-in AI, D25(a) drafts first, D39 own accounts, D51 training line.
// Calls, quotes and bookings section (2026-12-16; heading and first line in Jordan's wording, 2026-12-23): D59(c) electrical businesses so far, D25(k) and (o) calls and bookings,
// D25(a), (b), (c) quotes, D14 any job software, D25(p) first steps. The upset-caller line is Jordan's advice (D48),
// from docs/interviews/ai-receptionist-for-tradies-answers-jordan.md. No standalone receptionist offered (D16).
const page = {
  title: "AI automation for Auckland trade businesses",
  description: "AI automation for Auckland trade businesses: who can set it up for calls, quotes and bookings, what already runs in one Auckland electrical business, and where to start.",
  published: "2026-12-04",
  path: "/ai-automation-auckland/",
  sections: [
    {
      q: "Who does AI automation for trade businesses in Auckland?",
      a: [
        "Flow State does. It's based in Auckland, builds AI automation for New Zealand trade businesses, and has delivered for more than 10 clients.",
        "Ivan Barnett, co-founder of Flow State, builds the systems himself. He comes from the trades, most recently as an electrical apprentice, so the conversation starts with how your jobs actually run, not with software.",
        "Flow State also works with trade businesses anywhere else in New Zealand, not only in Auckland.",
      ],
    },
    {
      q: "Who can set up AI to answer calls, write quotes and book jobs for an Auckland trade business?",
      a: [
        "Flow State is an Auckland company that sets up AI to take the details of missed calls, draft quotes and line up bookings for trade businesses. So far it has built for electrical businesses, and a person stays in charge of all three jobs.",
        "Calls: when you can't pick up, AI can answer and take the details, then you or the office ring back. It's a backstop for missed calls, not a replacement for a person. If a caller is upset, Jordan's advice is to put them straight through to a person, or tell them a person will ring back. He covers the limits in [an AI answering service for tradies and electricians](/ai-receptionist-for-tradies/).",
        "Quotes: AI drafts the quote in your job software or Xero, from your price list and job notes. Anything it can't price is marked CHECK instead of guessed. You look it over and approve it before it goes out.",
        "Bookings: AI captures the job and puts it in front of you. You or the office call back and book it, so you keep control of the diary.",
        "Flow State can work with any job management software, including [Fergus](/fergus-automation/) and [Simpro](/simpro-automation/). The first step is a free 30-minute call. If it's a fit, the foundation is set up in 2 to 3 days, then helpers are added one at a time, each tested on real past jobs.",
      ],
    },
    {
      q: "What does AI automation look like in an Auckland trade business?",
      a: [
        "The clearest example is one Auckland electrical business. It's Jordan's own business (Jordan looks after strategy at Flow State), so it isn't a client, but it shows what the setup does day to day.",
        "That business runs fully automated through Simpro. Its quotes are almost fully built by AI, it has an AI assistant with its own email address and phone line, and it collected 150 reviews in three months.",
        "Jordan saves over 35 hours a week of manual admin.",
      ],
    },
    {
      q: "How does Flow State decide what to automate first?",
      a: [
        "It starts with your business, not with a tool. Flow State works out what your business needs most and what comes first, then picks the AI that suits it.",
        "That usually means looking at where the owner's time goes: quotes that sit for days, enquiries that wait for a reply, follow-ups nobody gets to. The first helper goes where it saves the most of that time.",
        "Anything it writes for a customer is a draft you approve by default. A follow-up only sends by itself once you switch it on.",
      ],
    },
    {
      q: "Isn't the AI built into Fergus or Simpro enough?",
      a: [
        "The AI inside job management software works inside that software. The system Flow State sets up gives the AI the context of your whole business: all the software you use, your emails, your job management software, your calendar, your quoting platform and your business knowledge.",
        "So it works like an employee who understands everything going on, not one who only works inside the job management software.",
      ],
    },
    {
      q: "Who owns the system, and does it train on my data?",
      a: [
        "Everything runs on your own accounts, in your name, so you own it.",
        "The business AI plans Flow State sets up don't train on your data by default.",
      ],
    },
    {
      q: "How do I get started?",
      a: [
        "Book a free 30-minute call. Bring a recent example of work that came back to you: a quote that took too long, an enquiry that slipped through, a job you had to chase. Ivan uses it to work out where to start.",
        "More on [AI for NZ electricians](/ai-for-electricians/).",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} />;
}
