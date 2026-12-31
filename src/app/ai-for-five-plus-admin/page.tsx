import type { Metadata } from "next";
import SizePage from "@/components/SizePage";

const path = "/ai-for-five-plus-admin/";
const title = "AI for a trade office with 5 or more admin staff";
const description = "At 5 or more admin staff, one shared system and one set of steps matter as much as the automation. Flow State onboards AI like a new employee.";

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
      eyebrow="5 or more admin staff"
      title={title}
      description={description}
      h1="AI when every desk has its own way of working"
      answer="At 5 or more admin staff, a new tool fails if it sits beside the work instead of inside it. Flow State onboards AI like a new employee: it needs the context of the business, the tools, the skills and the people. Everyone stays on the same software, and the drafts are built into the work they already do."
      week={[
        "The office has roles. One group quotes, one schedules, one invoices, one answers the customer. A new starter learns by asking the person next to them, and that person has their own shortcuts.",
        "A change announced in a meeting reaches some of the desks. The others keep the old steps, because the old steps still get the job out the door.",
      ]}
      problems={[
        "Each desk has its own shortcuts, and a new starter picks up whichever one sits closest.",
        "People are not connected to the same software, or not to the same version of the process.",
        "A login is handed out and nothing about the work changes.",
        "The team wants to finish the day, not learn a project called AI.",
      ]}
      does={[
        "Flow State finds the tasks that every desk repeats, and the ones only one role does.",
        "It builds those into the shared system, so the draft turns up inside the job each person already has open. An email assistant is still a good first step, because drafting a reply is familiar.",
        "It gives the AI the context of how the business runs, the way you would for a new employee, so every desk works from the same information.",
        "One-off automations are available for one role's bottleneck. The scope and rate are agreed before the work starts.",
      ]}
      first={[
        "One system every desk works in",
        "The task that every desk repeats",
        "Email drafts inside the job the person already has open",
        "The one step that holds a single role up",
      ]}
      faqs={[
        { q: "Why does a new AI tool stall at 5 admin staff?", a: "Because five people will invent five shortcuts, and a login does not change that. Flow State builds the new step into the software everyone already shares, so there is one way of doing it." },
        { q: "Do people have to want to learn AI?", a: "No. Most people want to do the job and go home. Flow State makes the new step the easy version of the task they already have, often starting with email." },
        { q: "What happens when a sixth person starts?", a: "They get the same software and the same steps as the others. The steps sit in the shared system, not in one person's head, so a new starter does not have to learn someone else's shortcuts." },
      ]}
    />
  );
}
