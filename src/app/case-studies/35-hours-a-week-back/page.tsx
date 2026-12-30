import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "How Jordan Statham saved over 35 hours a week on admin";
const description = "Jordan Statham explains how his Auckland electrical business prepares quotes after site visits, answers calls and asks customers for Google reviews.";
const path = "/case-studies/35-hours-a-week-back/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      eyebrow="Jordan's own business"
      title={title}
      path={path}
      author="jordan"
      lede="Jordan Statham runs The Conduction Company in Auckland and is a partner at Flow State. He uses Simpro in his own business, where he tests ideas before they go into client projects. The hours he reports cover admin across the company."
      outcomes={[
        "Over 35 hours a week of manual admin back",
        "Quotes come back almost fully built",
        "An AI assistant with its own email and phone",
        "150 reviews added in three months",
      ]}
      after={[
        "After a site visit, Jordan sends through a recording of the job details. The system transcribes it and starts preparing the quote while he travels back to the office. He checks the draft, makes changes and sends it to the customer.",
        "Ivan also set up a voice assistant for busy periods and after-hours calls, a website assistant to take enquiries and a tool that turns job footage into social posts.",
      ]}
      how={[
        {
          title: "Ask previous customers for feedback",
          body: "The team used to call customers after a job. Jordan says an email campaign asking past customers for feedback brought in 150 additional Google reviews for The Conduction Company in about three months.",
        },
        {
          title: "Connect through Simpro",
          body: "The business already runs on Simpro. Through Simpro's API, quotes, invoices, payments, suppliers, purchase orders and stock can be automated, on Simpro's Premium plan and with Simpro's approval. That kind of build is already running in this business.",
        },
        {
          title: "Give the AI the wider picture",
          body: "The setup is not limited to the job software. It also takes in emails, the calendar, quoting and the prices, rules and processes. In this business the AI pulls supplier pricing into the catalogue and builds pre-builds.",
        },
        {
          title: "Leave customer-facing work as drafts",
          body: "Quotes come back almost fully built. An assistant has its own email address and phone line. Review requests go out from the business's own phone or email when a job is paid. A person still approves what a customer sees.",
        },
        {
          title: "Hand it over",
          body: "The owner is shown how it fits together, and which decisions come back to a person. Support is agreed before any build starts.",
        },
      ]}
      close="This is what it looks like when the AI is connected around the job software, not only inside it. Book a call if you want the same kind of foundation in your business's name."
    />
  );
}
