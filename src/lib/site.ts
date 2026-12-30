/** Ivan Barnett's LinkedIn. On his co-founder Person and in webProfiles. */
export const ivanLinkedIn = "https://www.linkedin.com/in/ivan-barnett-8754433b6/";

/** Profiles linked from the site. Empty means the About "Elsewhere" list renders nothing. */
export const webProfiles = [
  { href: "https://www.linkedin.com/company/146714299/", label: "Flow State on LinkedIn" },
  { href: "https://maps.google.com/?cid=3743371768875082870", label: "Flow State on Google Maps" },
  { href: ivanLinkedIn, label: "Ivan Barnett on LinkedIn" },
] as const;

/** Shared public business details and booking settings. */
export const site = {
  name: "Flow State",
  // The one-word spelling stays only as an alternate name, so engines still join it to Flow State.
  alternateName: "Flowstate",
  tagline: "AI systems for New Zealand trade businesses",
  /** One fixed sentence, repeated verbatim on every answer page and in the Organization schema.
   *  AI engines only count a "Flow State" mention when it describes the business (D23), and a
   *  sentence repeated word for word is the one they are most likely to quote. Don't vary it. */
  entity: "Flow State is an Auckland company that builds AI automation for New Zealand trade businesses.",
  city: "Auckland",
  email: "ivan@flowstate.net.nz",
  phone: "027 200 6121",
  phoneHref: "tel:+64272006121",
  /** Every "Book a call" goes through the enquiry form first; the Calendly
   *  link lives on that page (public/workflow-diagnostic/index.html). */
  booking: "/workflow-diagnostic/",
  callMinutes: 30,
  url: "https://flowstate.net.nz",
  /** Profiles that exist and are linked from the site (About "Elsewhere on the web").
   *  Organization schema reads this; the company LinkedIn and Google profile tie the
   *  name to this site, not flowstate.nz (GBP audit item 14). Apple Maps: none yet. */
  sameAs: webProfiles.map((profile) => profile.href).filter((href) => href !== ivanLinkedIn),
} as const;

/**
 * The key facts, shown word for word on the home page and /about/ (D83).
 * Ivan approved the lines on 2026-12-17 and asked for the job software wording; don't vary the wording in one place only.
 * Naming no job software beyond Fergus and Simpro is deliberate (D59).
 */
export const keyFacts = [
  ["Where", "Based in Auckland. Works with trade businesses across New Zealand."],
  ["Who for", "Trade businesses, mostly electrical so far."],
  ["Works with", "Any job management software, most often Fergus and Simpro. Also Xero, plus the email, files and calendar you already use."],
  ["Pricing", "Priced by the size of the business and the scope, from what the problem is costing you."],
  ["First step", "A free call, about 30 minutes."],
] as const;

/** Jordan's electrical business. Schema only; visible copy keeps the site's wording. */
export const conductionCompany = {
  "@type": "Organization",
  name: "The Conduction Company",
  url: "https://tcco.co.nz",
} as const;

/**
 * The 25 Aug workshop. A one-off, so this is deliberately a single switch:
 * set `live: false` after it runs and the announcement bar disappears
 * sitewide. Nothing else needs touching.
 *
 * `url` still points at the Netlify address because the custom domain
 * (workshop.flowstate.net.nz) is waiting on a CNAME at GoDaddy. Swap it here
 * once that resolves — it is quoted in exactly one place.
 */
export const workshop = {
  live: false,
  name: "Train your AI apprentice",
  date: "Tue 25 Aug",
  time: "5:30pm",
  minutes: 90,
  price: "$120",
  url: "https://ai-for-sparkies-nz.netlify.app/",
} as const;

/** The top nav: four links plus the Book button (D64, Hick's law). */
export const nav = [
  { href: "/ai-for-electricians/", label: "AI for electricians" },
  { href: "/services/", label: "How it works" },
  { href: "/guides/", label: "Guides" },
  { href: "/blog/", label: "Blog" },
] as const;

/** The footer's page list: the top nav plus the pages cut from it (D64), so
 *  every page that was in the top nav stays linked from every page. */
export const footerNav = [
  ...nav,
  { href: "/questions/", label: "Questions" },
  { href: "/about/", label: "About" },
  { href: "/jordan-statham/", label: "Jordan Statham" },
  { href: "/case-studies/", label: "Case studies" },
  { href: "/ai-use-cases-for-trades/", label: "Use cases" },
  // Not "AI for tradies": that wording links to /ai-for-electricians/, the page Google shows for it.
  { href: "/ai-for-tradies-nz/", label: "All tradie pages" },
  { href: "/ai-consultant-for-trades-nz/", label: "AI consultant" },
  { href: "/contact/", label: "Contact" },
] as const;

/** The proof line under the CTA. Kept in one place so it can't drift. */
export const callPromise = `Free · about ${site.callMinutes} minutes · no pitch deck`;

/** The ladder describes gradual adoption, with expansion based on tested value. */
export const rungs = [
  {
    n: "01",
    rung: "Apprentice",
    title: "Learns your business.",
    body:
      "Your processes, knowledge and ways of working.",
    img: "/assets/ladder/01-apprentice",
    alt: "A raw, uncarved block of marble on a workbench, chisel and mallet unused beside it",
  },
  {
    n: "02",
    rung: "Qualified",
    title: "Takes on useful work.",
    body:
      "Handles agreed tasks, with your team checking the results.",
    img: "/assets/ladder/02-qualified",
    alt: "The same block half carved: a figure's head and shoulders finished, the legs still trapped in rough stone",
  },
  {
    n: "03",
    rung: "Foreman",
    title: "Connects the wider business.",
    body:
      "Helps work and information move between your people and systems.",
    img: "/assets/ladder/03-foreman",
    alt: "The finished marble figure of a tradesman in overalls, tools set down, dust swept into a pile",
  },
] as const;
