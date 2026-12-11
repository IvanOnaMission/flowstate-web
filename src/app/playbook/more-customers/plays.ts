/**
 * Bonus playbook: Getting more customers from the same lead volume.
 *
 * Mechanisms only. No client names, no prices, no percentages, no result figures.
 * Where a line describes how Flow State actually builds it, the source is D25:
 * drafts the owner approves (a), anything that can't be priced is marked for a
 * person (b), quotes drafted from the price list and job notes (c), a reply
 * drafted within minutes and quote follow-ups at 3 and 7 days that stop on a
 * reply, sending on its own only once switched on (e), a review request from
 * the owner's own phone or email that skips anyone asked in the last year (f).
 * The handover play is the job summary the crew uses. It is not a measured result.
 */

export const PAGE = {
  path: "/playbook/more-customers/",
  eyebrow: "Bonus playbook",
  title: "Getting more customers from the same lead volume",
  with: "With a better customer experience.",
  lead: "Same enquiries. Fewer of them going quiet between the first reply and the review.",
  check: "You still check what goes to a customer. A follow-up only sends itself once you switch that on.",
  calendly: "https://calendly.com/ivan-flowstate/30min",
} as const;

export const FLOW = [
  "Enquiry",
  "Same-day quote",
  "Auto follow-up",
  "Tidy handover",
  "Google review",
  "Next referral",
] as const;

export type Play = {
  n: string;
  icon: "quote" | "bell" | "handover" | "star" | "reply";
  title: string;
  mechanism: string;
  before: string;
  after: string;
  detail: string;
};

export const PLAYS: readonly Play[] = [
  {
    n: "01",
    icon: "quote",
    title: "Faster quoting",
    mechanism: "Site notes in. A draft quote out the same day.",
    before: "Three nights later, still writing it at 9pm",
    after: "Draft from the site notes, you check the numbers and send",
    detail: "Talk the notes in after the visit, or type them rough. The draft comes back in your format, from your price list. Anything it can't price is marked for you, not guessed.",
  },
  {
    n: "02",
    icon: "bell",
    title: "Automatic quote follow-ups",
    mechanism: "A quiet quote gets a polite nudge while you're on the tools.",
    before: "The lead goes quiet, and you notice next week",
    after: "A follow-up at 3 days and again at 7, and it stops if they reply",
    detail: "The note is drafted in your voice. It only sends itself once you switch that on. Until then, you hit send. A reply or a stop ends it.",
  },
  {
    n: "03",
    icon: "handover",
    title: "Handover the crew can use",
    mechanism: "The people on site see what the customer was promised.",
    before: "The promise lives in your head, or in a thread nobody opens",
    after: "A short handover the crew can actually read",
    detail: "What was agreed, what's included, what to watch. Fewer mix-ups on site, and a customer who got what they were told. That's the bit repeat work and referrals come from.",
  },
  {
    n: "04",
    icon: "star",
    title: "Google reviews on autopilot",
    mechanism: "Ask when they're happiest, not three weeks later.",
    before: "You mean to ask, then the next job starts",
    after: "A short ask ready after a tidy handover, from your own phone",
    detail: "It goes from your own phone or email, and it skips anyone you asked in the last year. Reviews, over time, help you show up when someone nearby searches. That isn't a guaranteed ranking.",
  },
  {
    n: "05",
    icon: "reply",
    title: "Faster replies to new enquiries",
    mechanism: "A draft reply in minutes, not at knock-off.",
    before: "The web form sits there until you're off the tools",
    after: "A draft reply within minutes, and you send it",
    detail: "Web forms and emails get a draft from the enquiry itself. You check it and send. The prospect isn't left to ring the next sparky while you're still on the job.",
  },
];
