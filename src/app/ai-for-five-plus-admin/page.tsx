import type { Metadata } from "next";
import SizePage from "@/components/SizePage";

const path = "/ai-for-five-plus-admin/";
const title = "AI for a trade office with 5 or more admin staff";
const description = "At 5 or more admin staff, training and one shared system matter as much as the automation. Flow State onboards AI like a new employee.";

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
      h1="AI when training the office is the job"
      answer="At 5 or more admin staff, a new tool fails if people are not shown how to use it. Flow State treats that as onboarding: the context of the business, the tools, the skills and the people. Everyone stays on the same software, and the drafts are built into the work they already do."
      week={[
        "The office has roles. One group quotes, one schedules, one invoices, one answers the customer. A new starter learns by asking the person next to them, and that person has their own shortcuts.",
        "A change announced in a meeting reaches some of the desks. The others keep the old steps, because the old steps still get the job out the door.",
      ]}
      problems={[
        "Training and onboarding are now essential, not a nice extra.",
        "People are not connected to the same software, or not to the same version of the process.",
        "A login is handed out and treated as training. It is not.",
        "The team wants to finish the day, not learn a project called AI.",
      ]}
      does={[
        "Flow State finds the tasks that every desk repeats, and the ones only one role does.",
        "It builds those into the shared system, then trains people on their own job. An email assistant is still a good first step, because drafting a reply is familiar.",
        "It keeps the setup current when a role changes or a new person starts. Onboarding the AI is the same job as onboarding the person.",
        "One-off automations are available for one role's bottleneck. The scope and rate are agreed before the work starts.",
      ]}
      first={[
        "One system, and a written way to join it",
        "Training for the role, not a single all-staff demo",
        "Email drafts inside the job the person already has open",
        "A check that new starters are on the same steps",
      ]}
      faqs={[
        { q: "Why is training the main job at 5 admin staff?", a: "Because five people will invent five shortcuts. Flow State onboards the way of working with the person: context, tools, skills and the team around them. A login does not do that." },
        { q: "Do people have to want to learn AI?", a: "No. Most people want to do the job and go home. Flow State makes the new step the easy version of the task they already have, often starting with email." },
        { q: "What happens when a sixth person starts?", a: "They get the same software and the same steps as the others. If onboarding is a one-off meeting, the office drifts. Keeping it current is part of the work." },
      ]}
    />
  );
}
