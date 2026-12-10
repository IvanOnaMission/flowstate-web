import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Ivan's answers Q1 to Q3 (docs/content/answers-batch-1.md). No Flow State price is published (D06; Ivan, 7 Dec: "you can remove the price from the site").
// Exception: the last line of "Is AI worth it for a business with 1 to 5 staff?" is an added referral to Jordan's post, not Ivan's answer (docs/plans/2026-12-02-blog-post-5.md).
const page = {
  title: "AI automation NZ: cost and what's included",
  description: "AI automation in NZ starts with a free call. The price is set by the size of your business and the scope, from what the problem is costing you. One-off automations are available. A retainer is optional.",
  path: "/ai-automation-cost/",
  sections: [
    {
      q: "What does AI automation cost in NZ?",
      a: [
        "Flow State doesn't publish a fixed price. Business Essentials, the starting build, is priced by the size of the business and the scope, from what the problem is costing you. A monthly retainer after that is optional. One-off automations are available too: Flow State agrees the scope and the rate before that work starts, and a retainer is not required.",
        "Hosting and the AI tools themselves are [your own running costs](/blog/what-ai-really-costs-a-month/), on top of the build.",
      ],
    },
    {
      q: "What is included in AI automation from Flow State?",
      a: [
        "It starts with a free 30-minute call. If it is a fit, Flow State writes an implementation plan, and you agree the scope and the rate before any build starts.",
        "The starting build sets up the accounts in your name, connects your job software and Xero, and builds the record of your prices, rules and processes. That foundation takes 2 to 3 days. Helpers are then added one at a time, and you still check a quote before it is sent.",
        "The full steps are on [services](/services/). Electricians can also read [AI for tradies in NZ](/ai-for-electricians/), and any trade can start at [AI for trades](/ai-for-trades-businesses/). How the work changes with the size of the office is on [AI by business size](/ai-by-business-size/).",
      ],
    },
    {
      q: "Can I buy a one-off automation?",
      a: [
        "Yes. One-off automations are available. Flow State prices that work before it starts, as one fee for the agreed piece, or as a monthly retainer if you want the work maintained and extended. The retainer is optional.",
      ],
    },
    {
      q: "How much does AI automation cost for a small trade business in NZ?",
      a: [
        "Business Essentials, the starting build, is priced by the size of the business and the scope. A monthly retainer after that is optional. Further work is also priced from what the problem is costing you: one fee up front, or a monthly retainer if you want Flow State to maintain it and build more over time.",
        "See [AI for NZ electricians](/ai-for-electricians/) and [Business Essentials](/services/#business-essentials).",
        "The price comes down to the size of the business and how much work you want done, and Flow State works it out from what the problem is costing you. If someone's losing five hours a week to quoting, that's the number Flow State starts from, and the build has to pay for itself off that. On top of that you pay your own running costs for hosting and AI.",
        "It starts with a free 30-minute call. If it's a fit, Flow State builds a custom implementation plan, and you and Flow State agree the scope and rate before any build starts.",
      ],
    },
    {
      q: "How long until AI automation pays for itself?",
      a: [
        "It depends on what you do with the time you get back. The build pays for itself when the owner puts those hours into work that pushes the business forward.",
        "Say AI lets your estimator get five more quotes out each week. If you've got the demand, that's five more chances to win a job every week, and the build pays for itself pretty quickly. If the saved time just disappears into other admin, it takes a lot longer.",
        "Before Flow State builds anything, it works it out as hours saved a week times your hourly rate times 52, so you know what it's worth going in.",
      ],
    },
    {
      q: "Is AI worth it for a business with 1 to 5 staff?",
      a: [
        "Yes. AI is worth it for any size of business, from one person up to a big company. What it does is take the repetitive parts of someone's job off them, the stuff they don't need to be doing anymore, so they can spend that time on the higher-priority work that grows the business.",
        "In a 1 to 5 person business that's usually the owner doing the quoting, invoicing and chasing on top of the actual work, so that's where it helps the most. For a small team Flow State would start with the one or two jobs that eat the most time rather than building everything at once.",
        "Jordan Statham, a Partner at Flow State, sets out [how to work out whether AI is worth it](/blog/is-ai-worth-it-for-trades/) on your own numbers.",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} />;
}
