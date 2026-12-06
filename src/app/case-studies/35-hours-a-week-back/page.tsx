import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Over 35 hours a week of admin automated";
const description = "Over 35 hours a week of admin back in a real NZ electrical business. Quotes come back almost fully built, with an AI assistant and 150 reviews in three months.";
const path = "/case-studies/35-hours-a-week-back/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      eyebrow="Jordan's own business"
      title={title}
      path={path}
      author="jordan"
      outcomes={[
        "Over 35 hours a week of manual admin back",
        "Quotes come back almost fully built",
        "An AI assistant with its own email and phone",
        "150 reviews added in three months",
      ]}
      after={[
        "This is Conduction Company, Jordan Statham's own electrical business in Auckland. It is the proving ground, not a paying client. He has been automating it for about 5 years, and it runs on Simpro.",
        "The AI pulls supplier pricing into his catalogue and builds pre-builds. New tools are tried here before they go into a client's business.",
      ]}
      how={[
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
