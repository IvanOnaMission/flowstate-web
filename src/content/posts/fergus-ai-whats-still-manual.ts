import type { Post } from "@/lib/post-rules";

/**
 * Independent read of Fergus's own public pages, checked 7 December 2026.
 * Not an interview. Byline is Ivan Barnett, founder. No client results added.
 */
const post: Post = {
  slug: "fergus-ai-whats-still-manual",
  h1: "Fergus AI: what it does and what a trades office still does",
  metaTitle: "Fergus AI: what it does and what a trades office still does",
  description:
    "What Fergus AI and Fergus Assistant do inside Fergus, what a NZ trades office still checks by hand, and where a Flow State setup fits around the software.",
  card: "What Fergus's own pages say Fergus AI and Fergus Assistant do, what a trades office still checks by hand, and where a setup around Fergus fits.",
  author: "ivan",
  published: "2026-12-07",
  updated: "2027-01-04",
  quiz: true,
  intro:
    "Last checked: 7 December 2026. This is a plain read for New Zealand electrical and trades businesses that already run on Fergus. The product facts come from Fergus's own pages, linked below. It is an independent view, not a Fergus brochure.",
  directAnswer:
    "Fergus Assistant is the AI inside Fergus. It prepares quotes, invoices and schedule changes from records already in the account, and a person still checks them before anything is sent. Flow State covers the email, the other admin, and team training around Fergus. The product facts come from Fergus's own pages.",
  sections: [
    {
      q: "What does Fergus AI actually do?",
      a: [
        "Fergus describes two experiences, and its own pages do not tell quite the same story.",
        "Fergus Assistant is the one in the product now. Fergus's help centre says it is built into Fergus on the web and in the Fergus Go app. You ask in plain language. It uses the jobs, customers, quotes, invoices and schedules already in that person's account, and it only shows what their Fergus permissions already allow. [The Assistant FAQ](https://help.fergus.com/en/articles/16915626-fergus-assistant-faqs) says it can find job and customer details, check schedules, prepare quotes and invoices, draft customer messages, and add supported job updates. What it can do may differ between the website and the phone app.",
        "[The getting started guide](https://help.fergus.com/en/articles/16878798-getting-started-with-fergus-assistant) goes further. It says you can set up a customer, a job and a quote from a description, find an old job from whatever you remember, see who is free when a booking changes, and turn a supplier file you attach into draft quote lines. It also covers preparing an invoice and the email that would go with it, marking payments once you have confirmed them, and asking what is still unbilled, unassigned, or missing from the timesheets. You can ask it to chart a number that is already in Fergus, such as what was invoiced last month. On the website, voice is speech turned into text. A fuller spoken conversation is on Fergus Go.",
        "Fergus AI is the newer name. [The Fergus AI page](https://fergus.com/fergus-ai/), read on 7 December 2026, says it works across jobs, customers, the team and the numbers, from the enquiry through to the invoice. It describes pulling an enquiry into a quote, getting follow-up emails ready, booking work, proposing a new plan when the day changes, catching missing time, and preparing quotes, invoices and customer follow-ups for you to confirm. The same page offers a free trial of 14 days, with no card needed.",
        "The help article [What is AI at Fergus?](https://help.fergus.com/en/articles/16935791-what-is-ai-at-fergus), written on 13 September 2026, still calls Fergus AI a beta and says it is coming soon. That article lists the same sort of jobs: see work that needs attention, prepare emails and notes, prepare quotes and invoices, and look at reports. If you are deciding this week, open both pages. They do not agree on whether Fergus AI is already on for everyone.",
        "[The Assistant product page](https://fergus.com/assistant/) matches the help centre more closely. It says Assistant can set up jobs, sort the day, prepare paperwork, draft customer messages, and build a table or a chart from Fergus data. It shows the work before anything important is created, changed, or sent.",
        "Assistant can also run a job on a schedule. [Fergus's automations guide](https://help.fergus.com/en/articles/18484955-automations-in-fergus-assistant), read on 30 December 2026, says you describe the job, check the card it shows you, and approve it once. After that it runs with your permissions and does not ask for confirmation each time. Fergus says nothing is sent to a customer unless you say so.",
      ],
    },
    {
      q: "What does a Fergus office still do by hand?",
      a: [
        "A person still checks the work, and Fergus says so on every one of these pages.",
        "Before you confirm or send, the getting started guide tells you to check the customer, the site and the job, the dates, the addresses and who is assigned, the quote and invoice lines, the quantities, prices, tax, totals and margins, the customer message and any attachment, and any important number against the record it came from. The FAQ says the same thing in shorter form: if it looks wrong, do not confirm it. Open the original record, fix it, and ask again. If the action is not supported yet, do that step in Fergus yourself.",
        "The assistant also stays inside Fergus. It works from records already in the account, plus a photo or a supplier file you attach to the conversation or to the job. The pages checked on 7 December 2026 do not describe it reading a separate inbox, a shared drive, or Xero on its own. A follow-up email it prepares is one it drafts for you to look at. It is not a claim that it sits in the inbox all day.",
        "Someone still decides who can see what. Fergus says each person only gets what their user type already allows, so the permissions are still an office job. And the judgement stays human. The help article's line is that the AI helps with the admin and does not replace it.",
        "For a typical trades office, that leaves the morning the software cannot see: the email that never became a Fergus record, the phone call, the supplier price that lives in another folder until someone attaches it, and the call on whether the draft is actually what you would send.",
      ],
    },
    {
      q: "Where does a Flow State setup fit around Fergus?",
      a: [
        "Keep Fergus as the job record. The built-in AI is useful when the job, the price and the customer are already in there, and a person is still going to check the draft.",
        "Flow State is the layer around that. On the [Fergus automation page](/fergus-automation/), the setup connects Fergus to the email, the phone, quoting and the other tools, puts the foundation in the owner's name, and trains the team. That is the email help, the admin that is not already a Fergus record, and the training, rather than a second copy of Fergus Assistant.",
        "Flow State is trained and backed by a real electrical company that has been automating its own business for five years. That company is the proving ground, not a paying client. Electricians can start on [AI for tradies in NZ](/ai-for-electricians/). Any other trade can start on [AI for trades](/ai-for-trades-businesses/). How the setup changes with the size of the office is on [AI by business size](/ai-by-business-size/). A wider comparison of built-in AI and a connected setup is on [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/).",
        "The workbook and the automations PDF are free from Flow State, after a short quiz.",
      ],
    },
  ],
  inShort:
    "Fergus Assistant works inside Fergus, on the records already there, and a person still confirms anything that matters. Fergus's own pages disagree on whether the newer Fergus AI experience is on for everyone. Flow State fits around Fergus, on the email and the other admin, and trains the team. It is backed by an electrical company that has been automating for five years.",
  faq: [
    {
      q: "Is Fergus Assistant the same thing as Fergus AI?",
      a: "Not on Fergus's own pages. Fergus Assistant is the assistant built into Fergus on the web and in Fergus Go. Fergus AI is the newer experience. The product page describes it as live. The help article from 13 September 2026 still calls it a beta that is coming soon. Last checked 7 December 2026.",
    },
    {
      q: "Will Fergus AI send a quote or an invoice by itself?",
      a: "Not unless you tell it to. For a one-off request, Fergus says Assistant shows a confirmation step before it creates, changes or sends anything. A scheduled automation is different: you approve it once, then it runs without asking each time. Fergus says nothing is sent to a customer unless you say so. The help centre says you still check customer details, dates, prices, quotes, invoices and messages before you approve them.",
    },
    {
      q: "Does Fergus Assistant cost extra?",
      a: "The Assistant FAQ, dated 8 October 2026, says the new AI tools are included in the current monthly Fergus subscription at no extra cost for now, and that Fergus will say so clearly before any new price applies. The Fergus AI page, read on 7 December 2026, also offers a free trial of 14 days with no card. Those are Fergus's words, not a Flow State price.",
    },
    {
      q: "Can Fergus AI read my email inbox or Xero?",
      a: "Not from the pages checked. Fergus Assistant uses what is already in that person's Fergus account, and a file you attach. Those pages do not describe a live read of a separate inbox, a shared drive, or Xero. Connecting Fergus to email and the other tools is the job described on Flow State's Fergus page.",
    },
    {
      q: "Do I still need someone to show the team, if Fergus already has AI?",
      a: "The software still asks a person to check every important draft, and each staff login only sees what Fergus already allows. Flow State trains the team as part of a setup around Fergus. The built-in assistant does not replace that.",
    },
  ],
  closing:
    "If Fergus is the job record and the rest of the office is still by hand, the [Fergus automation page](/fergus-automation/) is the longer answer on how Flow State connects around it.",
  sources: [
    { label: "Fergus Assistant FAQs (help centre, 8 October 2026)", href: "https://help.fergus.com/en/articles/16915626-fergus-assistant-faqs" },
    { label: "Getting started with Fergus Assistant (help centre, 13 September 2026)", href: "https://help.fergus.com/en/articles/16878798-getting-started-with-fergus-assistant" },
    { label: "What is AI at Fergus? (help centre, 13 September 2026)", href: "https://help.fergus.com/en/articles/16935791-what-is-ai-at-fergus" },
    { label: "Automations in Fergus Assistant (help centre), read 30 December 2026", href: "https://help.fergus.com/en/articles/18484955-automations-in-fergus-assistant" },
    { label: "Fergus AI product page, read 7 December 2026", href: "https://fergus.com/fergus-ai/" },
    { label: "Fergus Assistant product page, read 7 December 2026", href: "https://fergus.com/assistant/" },
  ],
  claims: [
    "Fergus Assistant is built into Fergus on the web and in Fergus Go; it uses jobs, customers, quotes, invoices and schedules already in the account; it follows that person's permissions; it can find details, check schedules, prepare quotes and invoices, draft customer messages and add supported updates; web and Go may differ; you confirm before customer-facing actions such as sending an invoice; if it is wrong, do not confirm, fix the record and ask again: Fergus Assistant FAQs, help.fergus.com/en/articles/16915626-fergus-assistant-faqs, written by Alyssa Smith, 8 October 2026, read 7 December 2026",
    "Included in the current monthly subscription at no extra cost for now, with notice before any new price: same FAQ, question 'How much does Fergus Assistant cost?'",
    "Getting started guide (Alyssa Smith, 13 September 2026, help.fergus.com/en/articles/16878798-getting-started-with-fergus-assistant), read 7 December 2026: ask in plain language; it asks for more detail when something is missing or more than one record matches; jobs, quotes from a description or an attached supplier file, finding old jobs, who is free, invoices and the email with them, recording payments after confirmation, unbilled and unassigned work, missing time, charts of numbers already in Fergus, photos and files on the job, voice on Go; checklist before confirming (customer, site, job, dates, addresses, assigned people, lines, quantities, prices, tax, totals, margins, messages, attachments, numbers against source records); if an action is not supported yet, do it in Fergus yourself. Example prompts on that page were not copied, so no sample prices or margins are repeated here",
    "What is AI at Fergus? (Max, 13 September 2026, help.fergus.com/en/articles/16935791-what-is-ai-at-fergus): Assistant list (find jobs and sites, schedules and timesheets, everyday admin, quotes and invoices, reports); Fergus AI described as 'Coming soon' and 'currently in beta', with a support path to join; AI helps with admin and does not replace judgement; check details before approving or sending. Read 7 December 2026",
    "Automations in Fergus Assistant (Alyssa Smith, help.fergus.com/en/articles/18484955-automations-in-fergus-assistant, no exact date shown), read 30 December 2026: a job handed over once and run on a schedule only; a New automation card to check and approve; runs with the user's current permissions and won't ask for confirmation each time; nothing is sent to a customer unless you say so",
    "Fergus AI product page https://fergus.com/fergus-ai/ read 7 December 2026: works across jobs, customers, team and numbers; enquiry to invoice; follow-up emails ready; booking, a new plan when the day changes, missing time; quotes, invoices and follow-ups prepared and the job updated once you confirm; free trial of 14 days with no card. The page does not repeat the help article's 'coming soon' line. No published date was on the page",
    "Fergus Assistant product page https://fergus.com/assistant/ read 7 December 2026: set up jobs, organise the day, prepare paperwork, build reports, draft messages, tables and charts; shows the work before anything important is created, changed or sent; voice-to-text on the web and a fuller voice conversation on Fergus Go; acts only when asked, with a confirmation step; follows existing permissions",
    "Pages checked do not describe a live read of a separate inbox, a shared drive, or Xero. That is an absence on those five pages, not a Fergus denial quoted from a terms document. A file you attach is described in the getting started guide",
    "Flow State connects Fergus to email, the phone, quoting and the other tools, sets the foundation up in the owner's name, and trains the team; many businesses keep Fergus and add Flow State around it: src/app/fergus-automation/page.tsx, the section 'Fergus has AI now. Do I still need Flow State?'",
    "Flow State is trained and backed by a real electrical company that has been automating its own business for five years; that business is the proving ground, not a paying client: src/app/about/page.tsx and src/app/jordan-statham/page.tsx. Five years, not six. No client count is used in this post",
    "Workbook and automations PDF are free after a short quiz: existing line on src/app/jordan-statham/page.tsx. The quiz link is FreeQuizLink, which uses freeQuizHref. The quiz contents are not described",
    "Byline: Ivan Barnett, Founder. This post is not from a Jordan interview. Jordan's posts stay his",
  ],
};

export default post;
