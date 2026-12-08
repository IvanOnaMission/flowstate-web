import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Ivan's answers Q7 and Q8 (D25 a, e, f).
const page = {
  title: "AI quote and lead follow-up for NZ tradies",
  description: "How Flow State sets up AI to reply to enquiries, follow up unanswered quotes and ask every customer for a Google review, with you approving the drafts.",
  path: "/quote-and-lead-follow-up/",
  sections: [
    {
      q: "Who can set up AI to follow up quotes and leads for a NZ tradie?",
      a: [
        "Flow State sets this up for trade businesses. New enquiries get a reply drafted within minutes, asking the right questions, and quotes with no reply get followed up at 3 and 7 days until the customer answers.",
        "Flow State sets these up as drafts first that you approve, then once you trust it you can switch it to send on its own. It stops as soon as someone replies or says stop.",
      ],
    },
    {
      q: "Can AI get me more Google reviews?",
      a: [
        "Yeah. Flow State sets it up so you actually ask every customer. When a job's paid, it drafts a review request that goes from your own phone or email, signed by you, and it skips anyone you've already asked in the last year.",
        "It runs in the background, so asking stops relying on you remembering at the end of a long day.",
        "One rule Flow State sticks to: never ask for a 5-star review and never only ask the happy customers. Google bans both, and it can get reviews taken down.",
      ],
    },
    // Added 2026-12-08 for D30 (issue 190). Sources: Q13 (D25 g); Q5 (D25 k); D59 (a, b); Q14 (D25 b, d); Q19 (D25 p).
    {
      q: "Will the follow-ups sound like me?",
      a: [
        "Flow State builds a voice profile from your meetings, emails and text messages, so the drafts match how you actually talk to customers. The profile can change with who you're replying to, so a supplier gets a different tone from a new customer.",
        "You can also tell it which words, phrases and symbols to use and which to never use. Everything still goes out from your own email or phone, signed by you.",
      ],
    },
    {
      q: "Can AI answer the phone and book the job?",
      a: [
        "It can answer and take the details, and then you or the office call back and book it. Flow State doesn't have the AI book jobs straight into your diary on its own, because customers don't trust that yet and you lose control of the diary.",
      ],
    },
    {
      q: "Is it only for quotes and leads?",
      a: [
        "No. Flow State's AI can help with all areas of a trade business, from marketing to client management, admin and retention, and it can chase overdue invoices too.",
      ],
    },
    {
      q: "What happens if the AI gets something wrong?",
      a: [
        "Anything it isn't sure about gets marked CHECK rather than guessed, and every helper is tested on real past jobs before it goes live.",
        "To set it up, Flow State needs your price list, some past quotes and invoices, and access to your job software and Xero, which you log into yourself.",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} />;
}
