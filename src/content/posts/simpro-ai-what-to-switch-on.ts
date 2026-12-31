import type { Post } from "@/lib/post-rules";

/**
 * Independent read of Simpro's own public pages, checked 7 December 2026.
 * Not an interview. Jordan's business is named only as a Simpro user, with no new result.
 */
const post: Post = {
  slug: "simpro-ai-what-to-switch-on",
  h1: "Simpro AI: what an electrical office should switch on first",
  metaTitle: "Simpro AI: what an electrical office should switch on first",
  description:
    "What an electrical office should switch on first in Simpro AI. JustDo drafts the job from the inbox, a person approves it, and the other tools can wait.",
  card: "Simpro's own pages, read for an electrical office: switch on JustDo first, keep the approval step, and leave the rest until that is normal.",
  author: "ivan",
  published: "2026-12-07",
  updated: "2027-01-04",
  quiz: true,
  intro:
    "Last checked: 7 December 2026, with Simpro's JustDo help guide read again on 30 December. This is a plain read of Simpro's own pages for an electrical business that already runs on Simpro. It is not a Simpro brochure. Jordan Statham's electrical business uses Simpro day to day. Nothing below is a quote from him, and no result is claimed for that business.",
  directAnswer:
    "Switch on JustDo first. Simpro describes it as the office assistant that drafts a job, customer or quote from an email or a file, and a person approves it. Flow State would not turn on every Simpro AI tool on day one. These product facts come from Simpro's own pages.",
  sections: [
    {
      q: "What should an electrical business switch on first in Simpro?",
      a: [
        "JustDo. That is Flow State's read of Simpro's own examples, not a ranking Simpro published.",
        "[The JustDo page](https://www.simprogroup.com/features/justdo-ai-office-assistant-field-service) starts with the office inbox. An email becomes a draft job. A photo from a new customer is checked against existing customers, then written into a job. A spreadsheet of sites is not typed in line by line. A quote request in an email or a PDF becomes line items for a person to review. For an electrical office, that is the work that arrives before anyone is on the tools.",
        "The same page says you can type or speak the instruction, or attach the email, photo, PDF or spreadsheet. Gmail and Google Drive can be connected as sources, so JustDo can be pointed at a message or a file. It looks for an existing customer before it creates a new one. A side panel shows what it is about to do, and the team approves it before anything sensitive happens.",
        "[Simpro's help guide](https://helpguide.simprogroup.com/articles/help-guide/justdo), updated 22 December 2026, says JustDo is part of Simpro Lightning and is still in early access for Lightning customers. It inherits that person's permissions, so someone who cannot create a quote in Simpro cannot create one through JustDo either. It asks a follow-up when a required field is missing, and it asks you to approve or reject before it runs the steps.",
        "The same guide now lists more than drafting. JustDo can move a sick technician's work, schedule activities in bulk, raise purchase orders, and invoice completed jobs. Those touch many records at once, so read the steps before you approve.",
      ],
    },
    {
      q: "What else does Simpro AI include, and what can wait?",
      a: [
        "JustDo is the one that writes records. JustAsk is the one that answers questions. The help guide still draws that line, but it is less sharp now: JustDo can also answer simple questions, such as a technician's hours or what is booked today.",
        "[Simpro Lightning](https://www.simprogroup.com/lightning) also names FieldReady, JobReady, JobScribe and JobBrief as available. Those sit with the person on site or with the job itself. They are useful, and they are not the first switch for an office that is still retyping the inbox. Get JustDo normal, with the approval step left on, before adding the field tools.",
        "The help guide still calls JustDo early access, and says it will guide you when it can't do what you asked. That is a reason to start with one kind of email, such as a new job request, and leave the odd ones for a person. It is not a reason to skip the approval step.",
      ],
    },
    {
      q: "Where does a Flow State setup fit around Simpro AI?",
      a: [
        "Keep Simpro as the job record, and keep JustDo's approval step. The built-in assistant is for work you can hand it inside Simpro.",
        "Flow State is the layer around that. On the [Simpro automation page](/simpro-automation/), the setup connects Simpro to email, the phone, quoting and the other tools, puts the foundation in the owner's name, and trains the team. Jordan Statham's own electrical business uses Simpro day to day. It is the proving ground, not a paying client.",
        "A comparison of what JustDo can see, and what a connected setup adds, is on [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/). Electricians who are not on Simpro can read [AI for tradies in NZ](/ai-for-electricians/). How the office setup changes with headcount is on [AI by business size](/ai-by-business-size/).",
        "The workbook and the automations PDF are free from Flow State, after a short quiz.",
      ],
    },
  ],
  inShort:
    "For an electrical office, switch on Simpro JustDo first and leave the approval step on. JustAsk answers questions. The field tools can wait until the inbox drafts are normal. Flow State connects the rest of the office around Simpro, and trains the team.",
  faq: [
    {
      q: "What is Simpro AI, and what is Simpro JustDo?",
      a: "Simpro Lightning is the AI package. JustDo is the office assistant that drafts jobs, customers and quotes from a plain instruction or a file. JustAsk is the separate tool for questions. Last checked 7 December 2026.",
    },
    {
      q: "Does JustDo send a quote on its own?",
      a: "Simpro's pages say no. JustDo shows a preview and asks for approval before anything sensitive is saved, including customer communications. It also stays inside the permissions that person already has in Simpro.",
    },
    {
      q: "Does Jordan Statham's electrical business use Simpro?",
      a: "Yes. He uses Simpro day to day. This post does not add a result, a quote or a number from that business. The Simpro page is the place that describes the setup.",
    },
    {
      q: "Should I switch on every Simpro AI tool at once?",
      a: "No. Start with JustDo on one kind of incoming job, and keep a person approving the draft. The help guide still calls JustDo early access.",
    },
  ],
  closing:
    "If Simpro is already the job record, the [Simpro automation page](/simpro-automation/) is the longer answer on how Flow State connects around it.",
  sources: [
    { label: "Simpro JustDo product page, read 7 December 2026", href: "https://www.simprogroup.com/features/justdo-ai-office-assistant-field-service" },
    { label: "Simpro help guide: JustDo, updated 22 December 2026", href: "https://helpguide.simprogroup.com/articles/help-guide/justdo" },
    { label: "Simpro Lightning, read 7 December 2026", href: "https://www.simprogroup.com/lightning" },
  ],
  claims: [
    "JustDo drafts a job, customer or quote from plain language or an email, photo, PDF or spreadsheet; checks for an existing customer; Gmail and Google Drive can be sources; the team approves before anything sensitive, including customer communications; opens from an icon on Simpro Premium pages: simprogroup.com/features/justdo-ai-office-assistant-field-service, read 7 December 2026. Simpro's own '18.5 hours' line on that page is not repeated",
    "Help guide helpguide.simprogroup.com/articles/help-guide/justdo, updated 22 December 2026: JustDo is the action tool and JustAsk is the question tool, though JustDo can also retrieve information (technician start and end times, today's jobs); reschedules a sick technician's work, bulk-schedules activities, raises purchase orders, invoices completed jobs; gives guidance when a prompt can't be done; part of Simpro Lightning; early access for Lightning customers; inherits the user's permissions; asks when a field is missing; summarises steps and asks Approve or Reject. Read 7 December 2026 and again 30 December 2026. The product and Lightning pages were not reread",
    "Lightning page simprogroup.com/lightning, read 7 December 2026: FieldReady, JobReady, JobScribe and JobBrief named as available. The 'switch these on later' order is Flow State's reading of Simpro's own office-first examples, not a Simpro ranking",
    "Jordan Statham's electrical business uses Simpro day to day, and it is the proving ground, not a paying client: src/app/simpro-automation/page.tsx and src/app/jordan-statham/page.tsx. No hours, quotes or other results are added in this post",
    "Flow State connects Simpro to email, the phone and the other tools, sets the foundation up in the owner's name, and trains the team: src/app/simpro-automation/page.tsx",
    "Workbook and automations PDF are free after a short quiz: src/app/jordan-statham/page.tsx. The link is FreeQuizLink via freeQuizHref",
    "Byline: Ivan Barnett, Founder. Not a Jordan interview",
  ],
};

export default post;
