import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Ivan's answer Q10 (D25 h); the built-in AI answer is D54 (b), worded as how the setup differs.
const page = {
  title: "Fergus API: what it can and can't do",
  description: "What Fergus AI is, what the Fergus API can and can't do, and how Flow State connects around Fergus. Last checked 30 December 2026.",
  path: "/fergus-automation/",
  sections: [
    {
      q: "Who can automate Fergus for a NZ trade business?",
      a: [
        "Flow State, an Auckland company, builds automation on Fergus for New Zealand trade businesses. It connects Fergus to the rest of your software: Xero, your calendar, your email and your AI.",
      ],
    },
    {
      q: "What is Fergus AI, and do I still need Flow State?",
      a: [
        "Last checked: 30 December 2026. Fergus announced its own AI on 13 September 2026. [Fergus Assistant](https://help.fergus.com/en/articles/16935791-what-is-ai-at-fergus) is built into Fergus on the web and in Fergus Go. You ask in plain language, Fergus prepares admin such as quotes and invoices, and you check it before it is sent. You can also approve a [scheduled automation](https://help.fergus.com/en/articles/18484955-automations-in-fergus-assistant) once, and it then runs without asking each time. [Fergus AI](https://fergus.com/fergus-ai/) is Fergus's newer way to take on admin from the enquiry through to the invoice, still inside Fergus. The help article from 13 September 2026 still calls Fergus AI a beta that is coming soon. The product page describes it as a live way to run the business. Open both if you are deciding this week.",
        "That AI works inside Fergus. Flow State connects across email, the phone, quoting and the other tools a business uses. Flow State works with any job management software. Fergus and Simpro are the ones it sees most often. Many businesses keep Fergus and add Flow State around it. See [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/).",
        "What Fergus's own pages say that AI does, and what a trades office still does by hand, is in [Fergus AI: what it does and what a trades office still does](/blog/fergus-ai-whats-still-manual/).",
      ],
    },
    {
      q: "What can the Fergus API and webhooks do?",
      a: [
        "The public Fergus API can create and update jobs, quotes, customers, sites, enquiries, calendar events, notes and tasks. It can read invoices. It cannot create them. The same document has no webhooks, so nothing pings you when a job changes. An outside tool has to ask.",
        "That is from Fergus's own API reference at [api.fergus.com/docs](https://api.fergus.com/docs), read on 30 December 2026, and the [personal access token guide](https://help.fergus.com/en/articles/14605426-fergus-api-personal-access-tokens-pats) (14 April 2026). A token is a key for one user, shown once, and it lasts 365 days. Only an Admin or a Full User can create one. The API allows 100 requests a minute per company. Quotes can be created on a job, published, and marked as sent. Customer invoices are list and read only. There is no payments endpoint in that reference.",
        "Fergus Assistant, the AI inside Fergus, is a different door. It can prepare an invoice for a person to check. The API is what outside software uses, and it stops at reading the invoice. The click-by-click of what the built-in AI does is in [Fergus AI: what it does and what a trades office still does](/blog/fergus-ai-whats-still-manual/).",
      ],
    },
    {
      q: "Can you connect Claude or ChatGPT to Fergus?",
      a: [
        "Yes. Fergus has its own connector for AI assistants, called the [Fergus MCP Server](https://help.fergus.com/en/articles/15439294-what-is-the-fergus-mcp-server). Fergus says it works with Claude and ChatGPT, and recommends starting with Claude. You ask in Claude or ChatGPT, and it looks up or changes the real records in Fergus.",
        "It can read and change jobs, quotes, customers, sites, contacts, calendar events and notes. Invoices, time entries and price books are read only, so it can't create an invoice.",
        "Think about who gets it. Only a Full User with Master User permission can connect it, because it sees what a Master Admin sees, including the financials. The Fergus article, dated 25 November 2026 and read on 30 December 2026, doesn't say whether the assistant asks before it changes a record. Check that before you rely on it.",
      ],
    },
    {
      q: "What can you automate in Fergus?",
      a: [
        "Inside Fergus, Flow State can use the API to create quotes from you talking into your phone, update jobs, schedule work and pull your job and financial info together.",
        "Fergus's API doesn't let you create invoices or record payments, so that side runs through Xero.",
        "But Fergus on its own only adds so much value. Where you really see it is when it's connected to everything else, your AI, your calendar, your email and a company brain that holds all the information about how your business runs. Then the AI sees the whole picture instead of one piece of it.",
      ],
    },
    {
      q: "Is this better than Fergus's own AI?",
      a: [
        "It does a different job. The AI inside Fergus only works inside Fergus. The system Flow State sets up gives the AI the context of your whole business: all the software you use, your emails, your job management software, calendar, quoting platform and business knowledge.",
        "So it works like an employee who understands everything, not one who only works inside the job software.",
        "More on [AI for NZ electricians](/ai-for-electricians/) and [Business Essentials](/services/#business-essentials).",
      ],
    },
    {
      q: "How does Fergus AI compare with a connected setup?",
      a: [
        "Fergus's [announcement](https://www.globenewswire.com/news-release/2026/09/13/3360663/0/en/fergus-launches-ai-first-job-management-for-tradespeople.html) is dated 13 September 2026. Fergus Assistant and Fergus Go were available then. Fergus AI was described as rolling out across Australia, New Zealand and the United Kingdom the following week. The help article written the same day still calls Fergus AI a beta.",
        "How Fergus's API compares with Simpro, AroFlo, Tradify and other NZ job software is in [Which job management software can you automate in NZ?](/blog/which-job-software-can-you-automate/).",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} modified="2026-12-30" />;
}
