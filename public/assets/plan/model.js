/**
 * Personal plan for a /playbook-free/ lead.
 * Pure: no network, no DOM. The thank-you screen, the plan page and the
 * Netlify function all import this file so the slug and the copy stay one place.
 *
 * Visible copy must not include a price, a percentage, a client name or a result
 * figure (D06). Turnover is used only to choose a sentence, never printed.
 */

export const PLAN_ORIGIN = "https://flowstate.net.nz";
export const CALENDLY = "https://calendly.com/ivan-flowstate/30min";
export const IVAN_EMAIL = "ivan@flowstate.net.nz";
export const PROMPTS_LINE = "There are prompts and templates you can use.";
export const KIT_PLAN_FIELD = "custom_plan_url";
export const KIT_PLAN_LABEL = "Custom plan URL";
export const BONUS_PATH = "/playbook/more-customers/";
export const PDF_PATH = "/playbook/Flowstate-AI-Setup-Workbook.pdf";

export const GROWTH_GROW = "I want to grow and build a great business";
export const GROWTH_HAPPY = "I'm happy where I am";
export const GROWTH_STRESSED = "I'm too stressed to think about growing";

export const ROLE_OWNER = "Owner or director";
export const ROLE_PARTNER = "Business partner";
export const ROLE_MANAGER = "Manager";
export const ROLE_OTHER = "Other";

/** Consumer inboxes. A work domain is anything else that looks like a real host. */
export const FREE_EMAIL_DOMAINS = [
  "gmail.com",
  "googlemail.com",
  "outlook.com",
  "outlook.co.nz",
  "hotmail.com",
  "hotmail.co.nz",
  "live.com",
  "live.co.nz",
  "msn.com",
  "windowslive.com",
  "yahoo.com",
  "yahoo.co.nz",
  "ymail.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "xtra.co.nz",
  "spark.co.nz",
  "slingshot.co.nz",
  "orcon.net.nz",
  "vodafone.co.nz",
  "vodafone.com",
  "one.nz",
  "clear.net.nz",
  "paradise.net.nz",
  "actrix.co.nz",
  "ihug.co.nz",
  "proton.me",
  "protonmail.com",
  "protonmail.ch",
  "pm.me",
  "aol.com",
  "gmx.com",
  "gmx.net",
  "mail.com",
  "hey.com",
  "fastmail.com",
  "fastmail.fm",
  "zoho.com",
];

const FREE = new Set(FREE_EMAIL_DOMAINS);

const TRADE_PHRASE = {
  Electrical: "an electrical business",
  Plumbing: "a plumbing business",
  Building: "a building business",
  HVAC: "an HVAC business",
  "Welding or fabrication": "a welding or fabrication business",
  Other: "a trades business",
};

const SINKS = {
  Quoting: {
    short: "Quoting",
    noun: "quoting",
    title: "Reverse-engineering your quoting",
  },
  Invoicing: {
    short: "Invoicing",
    noun: "invoicing",
    title: "Attack invoicing first",
    stages: [
      { n: "1", title: "Connect the finished job", body: "Connect the job software so a completed job, the variations and the materials can become a draft invoice." },
      { n: "2", title: "Send it the same day", body: "When the job is marked done, read the draft and send it. It stops sitting in a pile until Sunday." },
    ],
  },
  "Scheduling and dispatch": {
    short: "Scheduling",
    noun: "scheduling and dispatch",
    title: "Attack scheduling first",
    stages: [
      { n: "1", title: "Connect the board", body: "Connect the job list and the crew, so tomorrow's run can be drafted from what's actually booked." },
      { n: "2", title: "Check it before knock-off", body: "Read the draft, move the pieces, and send the who's-where note. You still decide who goes where." },
    ],
  },
  Emails: {
    short: "Emails",
    noun: "emails",
    title: "Attack the inbox first",
    stages: [
      { n: "1", title: "Show it how you reply", body: "Give it a few real threads and the way you write, so the draft sounds like you." },
      { n: "2", title: "You send the right ones", body: "It drafts the reply from the job and the last thread. You send the ones that are right." },
    ],
  },
  "Compliance and paperwork": {
    short: "Compliance",
    noun: "compliance and paperwork",
    title: "Attack the paperwork first",
    stages: [
      { n: "1", title: "Give it your templates", body: "Hand it the forms you already use, and one real job, so the pack matches your site." },
      { n: "2", title: "You sign it off", body: "It drafts the site pack. You check it, and you sign it off. It can't do that part." },
    ],
  },
  "Chasing payments": {
    short: "Chasing payments",
    noun: "chasing payments",
    title: "Attack chasing payments first",
    stages: [
      { n: "1", title: "Connect the invoices", body: "Connect invoicing so a quiet invoice shows up without you having to remember it." },
      { n: "2", title: "A polite chase, in your voice", body: "It drafts the chase. You send it, unless you've switched that follow-up on to send itself." },
    ],
  },
};

export const REVIEW_SCRIPT = "Hey [Name], thanks for taking us on. We're on a mission to get to [e.g. 100] Google reviews. It really helps out a small local business. If you've got 30 seconds, here's the link: [Google review link]";

export const TIME_SINKS = Object.keys(SINKS);

/** Lesson cards. Titles and durations match src/content/playbook.ts. */
export const STAGES = [
  { slug: "intro", n: 0, title: "Start here", duration: "1:31", poster: "/playbook/intro-poster.jpg", video: "/playbook/intro.mp4", gets: "Ivan's welcome. Watch this first, then take the stages in order.", foundation: false },
  { slug: "stage-1", n: 1, title: "Context", duration: "8:44", poster: "/playbook/posters/stage-1.jpg", video: "/playbook/videos/stage-1.mp4", gets: "The background it needs, so it works the way you do.", foundation: true },
  { slug: "stage-2", n: 2, title: "The AI Brain", duration: "6:56", poster: "/playbook/posters/stage-2.jpg", video: "/playbook/videos/stage-2.mp4", gets: "How it is set up to think.", foundation: true },
  { slug: "stage-3", n: 3, title: "Connect Your Tools", duration: "9:50", poster: "/playbook/posters/stage-3.jpg", video: "/playbook/videos/stage-3.mp4", gets: "Link the tools it should be able to use.", foundation: true },
  { slug: "stage-4", n: 4, title: "Focus", duration: "4:03", poster: "/playbook/posters/stage-4.jpg", video: "/playbook/videos/stage-4.mp4", gets: "Pick the work to do first.", foundation: false },
  { slug: "stage-5", n: 5, title: "Skills", duration: "5:33", poster: "/playbook/posters/stage-5.jpg", video: "/playbook/videos/stage-5.mp4", gets: "The jobs you teach it to do your way.", foundation: false },
  { slug: "stage-6", n: 6, title: "Automations", duration: "4:37", poster: "/playbook/posters/stage-6.jpg", video: "/playbook/videos/stage-6.mp4", gets: "Repeatable jobs set up to run.", foundation: false },
  { slug: "stage-7", n: 7, title: "Team Adoption", duration: "7:03", poster: "/playbook/posters/stage-7.jpg", video: "/playbook/videos/stage-7.mp4", gets: "How the team starts using it.", foundation: false },
  { slug: "stage-8", n: 8, title: "Map Your Business", duration: "6:51", poster: "/playbook/posters/stage-8.jpg", video: "/playbook/videos/stage-8.mp4", gets: "Map the business. This is the last stage.", foundation: false },
];

const ROLLOUT = {
  solo: {
    body: "You are the champion. Block one slot each week, the same time, and use it on a real job. That weekly time is what makes it stick.",
  },
  small: {
    body: "Pick one person in the office to own it. Give them a set block each week to learn the technology and use it on real jobs. That time is what brings the rest of the team along.",
  },
  large: {
    body: "Pick one keen person to be the champion. Give them a set block each week to learn the technology and pull the rest of the team along. Don't announce it to everyone on day one.",
  },
};

const SIZES = [
  { id: "solo", label: "Just you", line: "You run the one job yourself." },
  { id: "small", label: "Small office", line: "A keen champion in the office owns it." },
  { id: "large", label: "Bigger team", line: "A champion owns it, then pulls the team along." },
];

const cap = (value) => (value ? value.charAt(0).toUpperCase() + value.slice(1) : "");

export function planPath(slug) {
  return `/plan/${slug}/`;
}

export function planUrl(slug) {
  return `${PLAN_ORIGIN}${planPath(slug)}`;
}

export function planStorageKey(slug) {
  return `fs-plan:${slug}`;
}

export function slugFromPath(pathname) {
  const parts = String(pathname || "").split("/").filter(Boolean);
  if (parts[0] !== "plan" || parts.length !== 2) return "";
  return parts[1];
}

export function validSlug(slug) {
  return slug === "demo" || /^[a-f0-9]{12}$/.test(slug || "");
}

/** Same hash in the browser and in the Netlify function, so the thank-you link matches the email. */
export async function planSlug(email) {
  const norm = String(email || "").trim().toLowerCase();
  const data = new TextEncoder().encode(`flowstate-plan-v1:${norm}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 12);
}

export function emailDomain(email) {
  const at = String(email || "").trim().toLowerCase().split("@");
  if (at.length !== 2) return "";
  return at[1].replace(/\.+$/, "");
}

export function isFreeEmailDomain(domain) {
  return FREE.has(String(domain || "").trim().toLowerCase());
}

/** A hostname we are willing to request. Blocks IP literals and local names. */
export function publicDomain(domain) {
  const d = String(domain || "").trim().toLowerCase().replace(/\.$/, "");
  if (!/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(d)) return "";
  if (d === "localhost" || d.endsWith(".local") || d.endsWith(".internal") || d.endsWith(".localhost")) return "";
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(d)) return "";
  return d;
}

export function safeLogoUrl(url) {
  const value = String(url || "").trim();
  if (!value || value.length > 400 || value.includes("\\")) return "";
  if (value.startsWith("/assets/") && !value.includes("..")) return value;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" || parsed.username || parsed.password) return "";
    return parsed.href;
  } catch {
    return "";
  }
}

export function cleanName(value) {
  return String(value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 80);
}

export function cleanCompany(value) {
  const text = String(value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
  if (text.length < 2 || text.length > 60) return "";
  if (/https?:|<|>|[{}]/i.test(text)) return "";
  if (/cloudflare|just a moment|attention required/i.test(text)) return "";
  return text;
}

export function firstName(name) {
  const first = cleanName(name).split(/\s+/)[0] || "";
  if (!first || first.length > 40) return "";
  return first;
}

export function staffBucket(value) {
  if (value === "None, it's just me") return "solo";
  const n = value === "20+" ? 20 : Number(value);
  if (!Number.isFinite(n) || n <= 0) return "small";
  if (n <= 4) return "small";
  return "large";
}

/** A ready-to-paste prompt. It uses the owner's own quotes and invents no figures. */
export const QUOTE_PROMPT = `Look through my past quotes in my job software and reverse-engineer how I quote.

Show me, from those quotes only:
- how labour is charged
- how materials are marked up
- what is usually included and what is left out
- how the work is grouped on the quote
- the wording I use

Then list the blanks I still need to confirm, as questions, one at a time.
Do not invent figures. Mark anything you are not sure of as CHECK.
Wait for me to correct you before you draft a new quote.`;

export const API_NOTE = "For best performance and long-term consistency, connect your AI to your job management software through an API key. Claude in Chrome works to test it out, but for reliable day-to-day results you want an API key.";

export const JMS_WALKTHROUGH = {
  slug: "connect-jms-mcp",
  title: "Connect your JMS (Custom MCP)",
  kicker: "Walkthrough",
  duration: "5:35",
  poster: "/playbook/posters/connect-jms-mcp.jpg",
  video: "/playbook/videos/connect-jms-mcp.mp4",
  aspect: "1280 / 828",
  gets: "Connect your job management software as a custom MCP.",
  label: "Walkthrough: Connect your job management software as a custom MCP (5:35)",
};

export const QUOTE_TIP = {
  kicker: "Tips & Tricks",
  title: "Reverse-engineering your quoting",
  prompt: QUOTE_PROMPT,
  stages: [
    {
      n: "1",
      title: "Connect your job management software",
      note: "API key recommended",
      body: API_NOTE,
      film: {
        label: JMS_WALKTHROUGH.label,
        src: JMS_WALKTHROUGH.video,
        poster: JMS_WALKTHROUGH.poster,
        aspect: JMS_WALKTHROUGH.aspect,
      },
    },
    {
      n: "2",
      title: "Run the reverse-engineer prompt",
      body: "Paste this in. It pulls the patterns from your past quotes, shows how it thinks you quote a job, and leaves the blanks for you to fill.",
      prompt: QUOTE_PROMPT,
    },
  ],
};

export function mailLink(subject, name = "") {
  const who = firstName(name);
  const url = new URL(`mailto:${IVAN_EMAIL}`);
  url.searchParams.set("subject", who ? `${subject} — ${who}` : subject);
  url.searchParams.set("body", "Hi Ivan,\n\n");
  return url.toString();
}

export function calendlyLink({ name = "", email = "" } = {}) {
  const url = new URL(CALENDLY);
  url.searchParams.set("utm_source", "flowstate");
  url.searchParams.set("utm_medium", "custom-plan");
  url.searchParams.set("utm_campaign", "playbook-free");
  const cleaned = cleanName(name);
  if (cleaned) {
    const [first, ...rest] = cleaned.split(/\s+/);
    url.searchParams.set("name", cleaned);
    url.searchParams.set("first_name", first);
    if (rest.length) url.searchParams.set("last_name", rest.join(" "));
  }
  const mail = String(email || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(mail) && mail.length <= 200) url.searchParams.set("email", mail);
  return url.toString();
}

function sizeNote(turnover) {
  if (turnover === "Under $1M") return "Start smaller than you think. One job, working, beats a big rollout.";
  if (turnover === "$4-5M" || turnover === "$5-6M" || turnover === "$6-10M" || turnover === "$10M+") {
    return "There's a real operation behind this. Still start with one job, done properly, before it spreads.";
  }
  return "";
}

function opener({ trade, sink, growth, role }) {
  const business = TRADE_PHRASE[trade] || "a trades business";
  const noun = sink.noun;
  const manager = role === ROLE_MANAGER;
  const other = role === ROLE_OTHER;
  if (growth === GROWTH_STRESSED) {
    if (manager) return `You're in ${business}, and ${noun} is the admin job eating the office's evenings. This plan is about getting that time back for the team.`;
    if (other) return `This is ${business}, and ${noun} is the admin job eating the evenings. This plan is about getting that time back.`;
    return `You're running ${business}, and ${noun} is the admin job eating the evenings. This plan is about getting those evenings back.`;
  }
  if (growth === GROWTH_GROW) {
    if (manager) return `You're in ${business}, and ${noun} is the admin job in the way. This plan is about freeing up capacity so the team has room to grow.`;
    if (other) return `This is ${business}, and ${noun} is the admin job in the way. This plan is about freeing up capacity so the business has room to grow.`;
    return `You're running ${business}, and ${noun} is the admin job in the way. This plan is about freeing up capacity so you can grow.`;
  }
  if (growth === GROWTH_HAPPY) {
    if (manager) return `You're in ${business}, and you're happy where you are. ${cap(noun)} is still the job to take off the office, so it stays that way.`;
    if (other) return `This is ${business}, and the aim is to keep it that way. ${cap(noun)} is still the job to clear.`;
    return `You're running ${business}, and you're happy where you are. ${cap(noun)} is still the job to take off your plate, so it stays that way.`;
  }
  return `You're running ${business}, and ${noun} is the admin job to take on first.`;
}

/**
 * @param {object} input
 * @returns {object | null}
 */
function insertJmsWalkthrough(stages) {
  const next = stages.slice();
  const at = next.findIndex((stage) => stage.slug === "stage-3");
  next.splice(at + 1, 0, { ...JMS_WALKTHROUGH, n: 0 });
  return next;
}

export function buildView(input) {
  const sink = SINKS[input?.timeSink];
  if (!sink || !input?.trade) return null;
  const name = cleanName(input.name);
  const who = firstName(name);
  const bucket = staffBucket(input.adminStaff || "");
  const rollout = ROLLOUT[bucket];
  const role = input.role || "";
  const chips = [input.trade, sink.short, SIZES.find((s) => s.id === bucket)?.label || ""];
  if (role && role !== ROLE_OTHER) chips.push(role);
  return {
    sample: Boolean(input.sample),
    name,
    company: cleanCompany(input.company),
    logoUrl: safeLogoUrl(input.logoUrl),
    headline: who ? `${who}, here's where I'd focus your time` : "Here's where I'd focus your time",
    opener: opener({ trade: input.trade, sink, growth: input.growth || "", role }),
    chips: chips.filter(Boolean),
    steps: [
      {
        n: 1,
        kind: "foundation",
        strip: "Foundation",
        title: "Nail the foundation",
        body: "Three parts, in this order. Until this is done, every job you get the AI to do is a guess.",
        nodes: [
          { n: "1", title: "Organisation", points: ["Organisation instructions", "Personal instructions", "Project instructions"] },
          { n: "2", title: "Connecting the AI brain", text: "Connect the brain through GitHub, and put in how your business runs." },
          { n: "3", title: "Connecting your software", text: "Connect it to your emails, calendar, job management software, and any other software you use." },
        ],
      },
      {
        n: 2,
        kind: "sink",
        strip: sink.short,
        title: sink.title,
        quoting: input.timeSink === "Quoting",
        stages: input.timeSink === "Quoting" ? QUOTE_TIP.stages : sink.stages,
      },
      {
        n: 3,
        kind: "rollout",
        strip: "Champion",
        title: "Pick your AI champion",
        body: rollout.body,
        week: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      },
    ],
    stages: insertJmsWalkthrough(STAGES.map((stage) => ({
      ...stage,
      href: `/playbook/${stage.slug}/`,
      kicker: stage.n === 0 ? "Intro" : `Stage ${stage.n}`,
    }))),
    review: {
      title: "This messaging works really well for Google reviews.",
      script: REVIEW_SCRIPT,
    },
    quoting: input.timeSink === "Quoting",
    quoteTip: QUOTE_TIP,
    workbook: {
      line: PROMPTS_LINE,
      course: { href: "/playbook/", label: "Open the workbook" },
      pdf: { href: PDF_PATH, label: "Download the workbook (PDF)" },
    },
    calendly: calendlyLink({ name, email: input.email || "" }),
    mail: mailLink("My Flow State plan", name),
  };
}

export function demoInput() {
  return {
    slug: "demo",
    sample: true,
    name: "Sam",
    email: "",
    company: "Sample Electrical",
    logoUrl: "/assets/live/flowstate-logo-light.svg",
    trade: "Electrical",
    timeSink: "Quoting",
    adminStaff: "2",
    turnover: "$2-3M",
    growth: GROWTH_GROW,
    role: ROLE_OWNER,
  };
}

/** Fields the API and sessionStorage share. Email stays off the device store. */
export function planRecord(input) {
  return {
    slug: input.slug || "",
    sample: Boolean(input.sample),
    name: cleanName(input.name),
    company: cleanCompany(input.company),
    logoUrl: safeLogoUrl(input.logoUrl),
    trade: String(input.trade || ""),
    timeSink: String(input.timeSink || ""),
    adminStaff: String(input.adminStaff || ""),
    turnover: String(input.turnover || ""),
    growth: String(input.growth || ""),
    role: String(input.role || ""),
  };
}

export function visibleText(view) {
  return JSON.stringify(view, (key, value) => (key === "calendly" || key === "mail" || key === "logoUrl" || key === "href" || key === "poster" ? undefined : value));
}
