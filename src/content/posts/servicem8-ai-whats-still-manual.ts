import type { Post } from "@/lib/post-rules";

/**
 * Independent read of ServiceM8's public help and NZ pricing pages, checked 7 December 2026.
 * Does not claim Flow State has delivered a ServiceM8 build.
 */
const post: Post = {
  slug: "servicem8-ai-whats-still-manual",
  h1: "ServiceM8 AI: what it does and what's still manual",
  metaTitle: "ServiceM8 AI: what it does and what's still manual",
  description:
    "What ServiceM8 AI does inside the account, from Office Agent to the phone add-on, and what a trades office still checks. Last checked 7 December 2026.",
  card: "ServiceM8's own help pages: Office Agent drafts the admin inside ServiceM8, a person approves it, and the phone is a separate add-on.",
  author: "ivan",
  published: "2026-12-07",
  quiz: true,
  intro:
    "Last checked: 7 December 2026. This is a plain read of ServiceM8's own help pages for a New Zealand trade business that already uses ServiceM8. It is not a ServiceM8 brochure. Flow State has not published a ServiceM8 client result, and this post does not invent one.",
  directAnswer:
    "ServiceM8's Office Agent finds jobs and drafts quotes, invoices, emails and bookings inside the account, and a person approves them before they happen. It does not answer the phone. Flow State is for the admin outside that account. The product facts here come from ServiceM8's own pages.",
  sections: [
    {
      q: "What does ServiceM8 AI actually do?",
      a: [
        "Office Agent is the assistant inside ServiceM8. [The introducing page](https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/introducing-office-agent) says it can find and summarise jobs and clients, spot outstanding quotes and overdue invoices, read the ServiceM8 inbox, and prepare emails, SMS, bookings, job notes, quotes and invoices for you to review. Approving is what carries the action out.",
        "Chat sits in the online dashboard, and a voice conversation is available from a job in the mobile app. Online chat is private to that person. Scheduled tasks, such as a weekday check of work that needs attention, need the Office Agent Pro plan and the Business Owner role. Reports need the Advanced Reporting Pack.",
        "[ServiceM8's own comparison](https://support.servicem8.com/questions/general/what-is-the-difference-between-office-agent-phone-agent-auto-quote-and-mcp) splits the AI into four tools. Office Agent does not answer phone calls. Phone Agent is a separate add-on that answers calls. Auto-Quote and Auto-Invoice draft the description and the billing lines for one job from that job card and similar past jobs. A connector can also join ChatGPT or Claude to ServiceM8.",
        "On price, the [plans page](https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/office-agent-plans-and-daily-usage) says chat is included on current Starter, Growing, Premium and Premium Plus plans, with a daily allowance shared across the account. Pro is optional. For New Zealand the same page lists it at NZ$59 a month. When the allowance is used up, new runs pause until midnight in the account's timezone. There is no overage charge. A price for the Phone Agent was not on the pages checked.",
      ],
    },
    {
      q: "What does a ServiceM8 office still do by hand?",
      a: [
        "A person still approves. ServiceM8 says Office Agent prepares the action, and approving is what makes it happen. Decline it if the draft is wrong.",
        "The inbox it reads is the ServiceM8 inbox. The pages checked do not describe it reading a separate email account, a shared drive, or Xero on its own. The phone is a different product, and this post does not have a price for it.",
        "The daily allowance can run out, and then new runs wait. Who can use the chat depends on the security role. Scheduled tasks are not on the included plan.",
        "Flow State is trained on a real electrical business that has been automating for five years. That business runs on Simpro, so it is not a ServiceM8 example.",
      ],
    },
    {
      q: "Where does a Flow State setup fit around ServiceM8?",
      a: [
        "Keep ServiceM8 as the job record if it already runs the jobs. Office Agent is for the work already inside that account, with a person still approving the draft.",
        "The wider read of what each built-in AI can see is on [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/). How far ServiceM8's API goes, compared with Fergus, Simpro and Tradify, is in [which job software you can automate](/blog/which-job-software-can-you-automate/). How the setup changes with the size of the office is on [AI by business size](/ai-by-business-size/).",
        "The workbook and the automations PDF are free from Flow State, after a short quiz.",
      ],
    },
  ],
  inShort:
    "ServiceM8's Office Agent works inside the account and waits for approval. The phone is a separate add-on. Included chat has a daily cap, and Pro is a published NZ add-on. Flow State is for the admin that sits outside ServiceM8.",
  faq: [
    {
      q: "Does ServiceM8 AI answer the phone?",
      a: "Not Office Agent. ServiceM8 says Office Agent does not answer calls. Phone Agent is a separate add-on for ServiceM8 Phone. A price for Phone Agent was not on the pages checked on 7 December 2026.",
    },
    {
      q: "Does Office Agent send a quote by itself?",
      a: "ServiceM8 says it prepares the quote, the email or the invoice, and approving carries the action out. If the draft is wrong, decline it.",
    },
    {
      q: "How much is ServiceM8 Office Agent in New Zealand?",
      a: "The plans page lists chat as included on current paid plans, with a shared daily allowance. Office Agent Pro is listed at NZ$59 a month for New Zealand. That is ServiceM8's price, not a Flow State price.",
    },
    {
      q: "Can Office Agent read my Gmail or Xero?",
      a: "Not from the pages checked. It reads the ServiceM8 inbox and the jobs, clients and diary already in the account. A live read of a separate inbox or of Xero is not described.",
    },
  ],
  closing:
    "If you want the API comparison next to this, start with [which job software you can automate](/blog/which-job-software-can-you-automate/).",
  figures: ["NZ$59"],
  sources: [
    { label: "Introducing Office Agent, read 7 December 2026", href: "https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/introducing-office-agent" },
    { label: "Office Agent plans and daily usage, read 7 December 2026", href: "https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/office-agent-plans-and-daily-usage" },
    { label: "Office Agent, Phone Agent, Auto-Quote and MCP, read 7 December 2026", href: "https://support.servicem8.com/questions/general/what-is-the-difference-between-office-agent-phone-agent-auto-quote-and-mcp" },
  ],
  claims: [
    "Office Agent finds and summarises jobs and clients, reads the ServiceM8 inbox, prepares emails, SMS, bookings, notes, quotes and invoices for approval, and approving carries out the action; chat in the dashboard; voice from a job in the app; scheduled tasks need Pro and the Business Owner role; reports need the Advanced Reporting Pack; online chat is private: support.servicem8.com introducing Office Agent, read 7 December 2026",
    "Office Agent does not answer phone calls; Phone Agent is a separate add-on; Auto-Quote and Auto-Invoice draft a description and billing lines for one job from the job card and similar past jobs; MCP connects ChatGPT or Claude: ServiceM8 support answer, read 7 December 2026. No Phone Agent price was on that page",
    "NZ$59 a month for Office Agent Pro in New Zealand; chat included on current Starter, Growing, Premium and Premium Plus with a shared daily allowance; runs pause at the cap with no overage charge; resets at midnight in the account timezone: Office Agent plans and daily usage, read 7 December 2026. ServiceM8's price, not Flow State's",
    "Five years, and that business runs on Simpro, not ServiceM8: src/app/about/page.tsx and src/app/simpro-automation/page.tsx. No ServiceM8 client result is claimed",
    "Quiz link is FreeQuizLink via freeQuizHref. Workbook line: src/app/jordan-statham/page.tsx",
    "Byline: Ivan Barnett, Founder. Not an interview",
  ],
};

export default post;
