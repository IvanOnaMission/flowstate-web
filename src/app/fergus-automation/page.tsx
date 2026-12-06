import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Ivan's answer Q10 (D25 h); the built-in AI answer is D54 (b), worded as how the setup differs.
const page = {
  title: "Fergus automation for NZ trade businesses",
  description: "Flow State builds automation on Fergus for NZ trade businesses: what AI can do in Fergus, what its API can't, and why it works best connected to Xero and email.",
  path: "/fergus-automation/",
  sections: [
    {
      q: "Who can automate Fergus for my trade business?",
      a: [
        "Flow State builds automation on Fergus for New Zealand trade businesses. It connects Fergus to the rest of your software: Xero, your calendar, your email and your AI.",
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
      q: "Fergus has AI now. Do I still need Flow State?",
      a: [
        "Fergus announced its own AI on 13 September 2026. [Fergus Assistant](https://help.fergus.com/en/articles/16935791-what-is-ai-at-fergus) is built into Fergus on the web and in Fergus Go. You ask in plain language, Fergus prepares admin such as quotes and invoices, and you check it before it is sent. [Fergus AI](https://fergus.com/fergus-ai/) is Fergus's newer way to take on admin from the enquiry through to the invoice, still inside Fergus. Fergus's [announcement](https://www.globenewswire.com/news-release/2026/09/13/3360663/0/en/fergus-launches-ai-first-job-management-for-tradespeople.html) is dated 13 September 2026.",
        "That AI works inside Fergus. Flow State connects across email, the phone, quoting and the other tools a business uses. Flow State sets up the AI foundation in the owner's name, and trains the team. Many businesses keep Fergus and add Flow State around it. See [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/).",
        "What Fergus's own pages say that AI does, and what a trades office still does by hand, is in [Fergus AI: what it does and what a trades office still does](/blog/fergus-ai-whats-still-manual/).",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} />;
}
