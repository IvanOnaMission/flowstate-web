import AnswerPage, { answerMetadata } from "@/components/AnswerPage";

// Ivan's answer Q11, with the "no full Simpro build yet" line dropped and Jordan's business as the proof point (D24, D25 i).
// The built-in AI answer is D54 (b), worded as how the setup differs.
const page = {
  title: "Simpro automation for NZ electrical contractors",
  description: "An NZ electrical business already runs fully automated through Simpro. Flow State builds that automation for NZ electrical contractors.",
  path: "/simpro-automation/",
  sections: [
    {
      q: "Who can automate Simpro for an electrical contractor in NZ?",
      a: [
        "Flow State does. Jordan, who looks after strategy at Flow State, runs his electrical business on Simpro, and it's fully automated through Simpro. He has his AI pulling supplier pricing into his catalogue and building pre-builds.",
        "So what Flow State builds for Simpro is already running in a real electrical business.",
      ],
    },
    {
      q: "What can you automate in Simpro?",
      a: [
        "Through Simpro's API, Flow State can automate quotes, invoices, payments, suppliers, purchase orders and stock. That goes further than Fergus.",
        "The catch is you need Simpro's Premium plan for the API and for quotes, and Simpro has to approve the connection.",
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
        "How Simpro's API compares with Fergus, AroFlo, Tradify and other NZ job software is in [Which job management software can you automate in NZ?](/blog/which-job-software-can-you-automate/).",
      ],
    },
  ],
} as const;

export const metadata = answerMetadata(page);

export default function Page() {
  return <AnswerPage {...page} />;
}
