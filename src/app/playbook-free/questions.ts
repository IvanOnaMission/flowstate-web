/**
 * The /playbook-free/ quiz, one question per screen. `field` is the Netlify form
 * field name; netlify/lib/playbook.mjs reads the same names.
 * Role and trade strings are also matched in that file for the CRM customer type.
 */
export type Option = { label: string };
export type Question = {
  field: string;
  summary: string;
  question: string;
  note?: string;
  options: Option[];
  /** "numbers" is the 1 to 20 admin-staff grid. */
  layout?: "numbers";
};

const plain = (...labels: string[]): Option[] => labels.map((label) => ({ label }));

export const ROLE_OWNER = "Owner or director";
export const ROLE_PARTNER = "Business partner";
export const ROLE_MANAGER = "Manager";
export const ROLE_OTHER = "Other";

export const TRADE_ELECTRICAL = "Electrical";

export const TURNOVER_UNDER = "Under $1M";
export const TURNOVER_MID = "$2-3M";

export const GROWTH_GROW = "I want to grow and build a great business";
export const GROWTH_HAPPY = "I'm happy where I am";
export const GROWTH_STRESSED = "I'm too stressed to think about growing";

export const PRIORITY_NOW = "Right now";
export const PRIORITY_SOON = "Within 3 months";
export const PRIORITY_LOOKING = "Just looking, sometime in the next year";

export const INVEST_NOT_READY = "Not ready to invest";
export const INVEST_5K_10K = "$5,000 - $10,000";
export const INVEST_10K_20K = "$10,000 - $20,000";
export const INVEST_20K_PLUS = "$20,000+";

/** Previous first option, kept so in-flight quizzes still disqualify and hide the VSL. */
export const INVEST_NOT_READY_5K = "Not ready to invest $5,000+ right now";

/** Old Yes / Depends / No answers, kept so in-flight quizzes still qualify the same way. */
export const INVEST_YES = "Yes";
export const INVEST_DEPENDS = "Depends on the cost";
export const INVEST_NO = "No";

/** Earlier unreleased brackets from this PR, kept so a mid-quiz preview still maps cleanly. */
export const INVEST_UNDER_2K = "Less than $2,000";
export const INVEST_2K_5K = "$2,000 – $5,000";
export const INVEST_5K_10K_EN = "$5,000 – $10,000";
export const INVEST_10K_20K_EN = "$10,000 – $20,000";

const STAFF = [...Array.from({ length: 20 }, (_, i) => String(i + 1)), "20+", "None, it's just me"];

export const questions: Question[] = [
  {
    field: "trade",
    summary: "Trade",
    question: "What kind of trades business are you?",
    options: plain(TRADE_ELECTRICAL, "Plumbing", "Building", "HVAC", "Welding or fabrication", "Other"),
  },
  {
    field: "admin_staff",
    summary: "Admin staff",
    question: "How many admin staff do you have?",
    note: "People on the paperwork, not on the tools.",
    options: plain(...STAFF),
    layout: "numbers",
  },
  {
    field: "turnover",
    summary: "Yearly turnover",
    question: "What's your yearly turnover?",
    options: plain(TURNOVER_UNDER, "$1-2M", TURNOVER_MID, "$3-4M", "$4-5M", "$5-6M", "$6-10M", "$10M+"),
  },
  {
    field: "role",
    summary: "Role",
    question: "What's your role?",
    options: plain(ROLE_OWNER, ROLE_PARTNER, ROLE_MANAGER, ROLE_OTHER),
  },
  {
    field: "time_sink",
    summary: "Biggest admin time",
    question: "What eats the most admin time?",
    note: "Pick the one that hurts most.",
    options: plain("Quoting", "Invoicing", "Scheduling and dispatch", "Emails", "Compliance and paperwork", "Chasing payments"),
  },
  {
    field: "growth",
    summary: "Where they are at",
    question: "Where are you at with the business?",
    options: plain(GROWTH_GROW, GROWTH_HAPPY, GROWTH_STRESSED),
  },
  {
    field: "priority",
    summary: "Admin priority",
    question: "Is sorting your admin a priority?",
    options: plain(PRIORITY_NOW, PRIORITY_SOON, PRIORITY_LOOKING),
  },
  {
    field: "invest",
    summary: "Investment",
    question: "If we can show AI will save you real time and money, roughly what could you invest in setting it up?",
    options: plain(INVEST_NOT_READY, INVEST_5K_10K, INVEST_10K_20K, INVEST_20K_PLUS),
  },
];

export const TRACKING = ["ad_id", "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "landing_path", "fbclid", "fbc", "fbp"] as const;

/** Contact form. Netlify keeps every name listed in the static form. */
export const contactFields = ["name", "email", "phone", ...TRACKING] as const;

/** Quiz form, posted after the contact form and matched on email. `fit` is qualified or playbook only. */
/** qualified_event_id is the browser pixel id, echoed to the Conversions API. Click ids match the signup. */
export const answerFields = ["name", "email", "phone", ...questions.map((q) => q.field), "fit", "qualified_event_id", "fbclid", "fbc", "fbp"] as const;
