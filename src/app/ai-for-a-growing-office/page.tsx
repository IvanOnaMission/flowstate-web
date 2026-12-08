import type { Metadata } from "next";
import SizePage from "@/components/SizePage";

const path = "/ai-for-a-growing-office/";
const title = "AI for a trade office with 2 to 4 admin staff";
const description = "Once a trade business has more than one admin person, everyone needs the same software and the same cloud records. Flow State finds the gaps and builds to them.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/hero/workshop-hook.jpg"] },
};

export default function Page() {
  return (
    <SizePage
      path={path}
      eyebrow="2 to 4 admin staff"
      title={title}
      description={description}
      h1="AI when the office is more than one person"
      answer="Once there is more than one admin person, the problems get bigger and more particular to that company. Everyone has to be on the same software, with the records hosted so each person can open the same data. Flow State finds which handoffs are still manual, then builds the drafts and the shared record around them."
      week={[
        "One person does quotes, another does the inbox, another books the work. A job moves by being told, forwarded, or retyped. Two people can update two versions of the same customer.",
        "The week goes well when a job opened by one person is the job the next person sees. It goes badly when the price, the photos or the next booking sit on one laptop.",
      ]}
      problems={[
        "More than one admin person, and more than one way of doing the same task.",
        "Files and logins that only one desk can open.",
        "Custom steps that grew with the company and were never written down.",
        "A new habit that one person adopts and the others work around.",
      ]}
      does={[
        "Flow State maps where a job changes hands, and where someone is still retyping.",
        "It puts the team on one job system in the cloud, then builds the drafts inside that system. Email assistants help, and they only help if every admin person is looking at the same job.",
        "It trains each person on the part they actually do, so adopting it is the job, not an extra meeting.",
        "The build is more custom than a one-man band. One-off automations are still available for a single painful step. The scope and rate are agreed first.",
      ]}
      first={[
        "One job system every admin person can open",
        "The same customer record, not a copy on each desk",
        "Email drafts tied to that record",
        "The handoff from quote to booking to invoice",
      ]}
      faqs={[
        { q: "Why does a second admin person change the AI setup?", a: "Because the data has to be shared. Flow State puts everyone on the same software, hosted so each person can open it, and then automates the steps between them." },
        { q: "Can each admin person keep their own spreadsheet?", a: "That is the problem this stage creates. Two versions of a job means the draft, the booking and the invoice can disagree. One record is the point." },
        { q: "Is the build still a simple list of quotes and emails?", a: "Partly. Quotes, emails, follow-ups and bookings are still there. They are now custom to how this office splits the work, so Flow State fits the system to the company rather than the other way around." },
      ]}
    />
  );
}
