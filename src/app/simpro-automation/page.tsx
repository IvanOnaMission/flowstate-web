import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Ivan's answer Q11, with the "no full Simpro build yet" line dropped and Jordan's business as the proof point (D24, D25 i).
// The built-in AI answer is D54 (b), worded as how the setup differs.
// The API and webhooks section is from Simpro's developer docs, read 2026-12-16: one operation list per resource
// (Quotes, Jobs, Invoices, Customer Payments, Vendor Orders, Catalogs, Schedules, Inventory), API Call Limits,
// Web Hooks and Webhook Subscriptions. Drafts by default is D25 (a).
const page = {
  title: "Simpro automation for NZ electrical contractors",
  description: "What Simpro JustDo does, what Simpro's API and webhooks can read and write, and how Flow State connects around Simpro. API checked 16 December 2026.",
  path: "/simpro-automation/",
  sections: [
    {
      q: "What is Simpro JustDo?",
      a: [
        "Last checked: 14 December 2026. JustDo is Simpro's AI office assistant inside Simpro Lightning. You tell it what to do in plain language, or hand it an email, a photo, a PDF or a spreadsheet, and it drafts the job, the customer or the quote. The team checks that draft and approves it before anything sensitive is saved. That is Simpro's own [JustDo page](https://www.simprogroup.com/features/justdo-ai-office-assistant-field-service).",
        "The same page says JustDo comes with [Simpro Lightning](/blog/simpro-lightning-built-in-or-connected/), looks for an existing customer first, and can use Gmail or Google Drive as a source. It does not say JustDo is still in early access. It does say JustDo will not cover every case yet, and that it uses the same credits as other Lightning features.",
      ],
    },
    {
      q: "Who can automate Simpro for an electrical contractor in NZ?",
      a: [
        "Flow State does. Jordan Statham, co-founder of Flow State, owns Conduction Company. That business runs on Simpro, and he has been automating it for about 5 years. The write-up is [35 hours a week back](/case-studies/35-hours-a-week-back/). He has his AI pulling supplier pricing into his catalogue and building pre-builds.",
        "So what Flow State builds for Simpro is already running in his own electrical business, not in a paying client's.",
      ],
    },
    {
      q: "What can the Simpro API and webhooks do?",
      a: [
        "The Simpro API can create and update customer payments, invoices, quotes, jobs, supplier orders and catalogue items. It can also book and remove schedules. Simpro has webhooks too, so it can tell another system when a job is created, a job status changes, a quote is updated or a payment comes in.",
        "That is from [Simpro's own API documentation](https://developer.simprogroup.com/apidoc/?page=5b265889ce433f9710dcef721505c158), read on 16 December 2026. Not everything can be written. Stock transfers and stock takes can be created, but the stock item list itself is read only. Simpro starts refusing calls when one build gets more than 10 a second from an integration.",
        "Your own Simpro administrator can let an outside tool in, under System, Setup, API, Applications. Webhooks are set up in the same API menu. A partner app that is switched on across every Simpro build has to be shown to Simpro first. Once Simpro approves it, Simpro issues one set of credentials.",
        "The checking stays with you. Quotes and customer messages from a Flow State setup are drafts you approve by default. Simpro's API terms have limits of their own, and those are in [Which job management software can you automate in NZ?](/blog/which-job-software-can-you-automate/).",
      ],
    },
    {
      q: "What can you automate in Simpro?",
      a: [
        "Through Simpro's API, Flow State can automate quotes, invoices, payments, suppliers, purchase orders and stock. That goes further than Fergus.",
        "Simpro's [pricing page](https://www.simprogroup.com/pricing) lists Open API under available integrations. It does not say the API is only on a Premium plan, and it does not publish an API price. Quoting is listed on the base plan.",
        "One handy thing about Simpro is you can set up your own drop-down options and statuses inside it, and each one can trigger an automation, so when a job moves to a new status the next step happens on its own.",
        "Same as Fergus though, the big benefit comes when it's connected to all your other software, so the AI can see everything your business is doing.",
      ],
    },
    {
      q: "Is this better than Simpro's own AI?",
      a: [
        "It does a different job. The AI inside Simpro only works inside Simpro. The system Flow State sets up gives the AI the context of your whole business: all the software you use, your emails, your job management software, calendar, quoting platform and business knowledge.",
        "So it works like an employee who understands everything, not one who only works inside the job software.",
        "More on [AI for NZ electricians](/ai-for-electricians/) and [Business Essentials](/services/#business-essentials).",
      ],
    },
    {
      q: "Simpro has AI now. Do I still need Flow State?",
      a: [
        "Simpro introduced [JustDo](https://www.simprogroup.com/features/justdo-ai-office-assistant-field-service) in November 2026. It is an AI office assistant in Simpro Lightning. You tell it what needs doing in plain language, or hand it an email, a photo, a PDF or a spreadsheet, and it drafts the job, the customer or the quote. Your team checks the draft and approves it before anything is saved. Simpro's [write-up](https://www.simprogroup.com/blog/manual-data-entry-rekeying-jobs-field-service) is dated 17 November 2026.",
        "JustDo works inside Simpro. Flow State connects across email, the phone, quoting and the other tools a business uses. Flow State sets up the AI foundation in the owner's name, and trains the team. Many electrical businesses keep Simpro and add Flow State around it. See [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/).",
        "What an electrical office should switch on first, from Simpro's own pages, is in [Simpro AI: what an electrical office should switch on first](/blog/simpro-ai-what-to-switch-on/).",
        "How Simpro's API compares with Fergus, AroFlo, Tradify and other NZ job software is in [Which job management software can you automate in NZ?](/blog/which-job-software-can-you-automate/). A wider set of tools is in [Best AI tools for NZ electricians](/guides/best-ai-tools-for-nz-electricians/).",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} modified="2026-12-16" />;
}
