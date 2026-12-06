import type { Metadata } from "next";
import SizePage from "@/components/SizePage";

const path = "/ai-for-ten-plus-admin/";
const title = "AI for a trade office with 10 or more admin staff";
const description = "At 10 or more admin staff, the whole team has to use the same systems. Flow State trains them in. Any dollar figure on this page is your own worked example.";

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
      eyebrow="10 or more admin staff"
      title={title}
      description={description}
      h1="AI when the whole office has to be on board"
      answer="At 10 or more admin staff, the important part is that the whole team actually uses the same systems. Flow State finds the repeated work, builds it into that shared software, and trains people so the new step is easier than the old one. Any money figure on this page is a sum you fill in. It is not a result."
      week={[
        "The office is large enough that two teams can solve the same problem differently. A quote, a booking and an invoice can pass through several people before a customer sees them.",
        "A tool that one keen person uses does not change the week. The week changes when the desks that touch the job are on the same steps.",
      ]}
      problems={[
        "Getting the whole team on board matters more than adding another feature.",
        "People will route around a system that makes the day harder.",
        "The work is highly custom. A template from a smaller company will not fit.",
        "Time across many desks can be large. That is a sum to calculate, not a number to claim.",
      ]}
      does={[
        "Flow State diagnoses where the hours sit, role by role, before it builds.",
        "It connects everyone to the same software and the same data, then builds the drafts into those jobs.",
        "It trains the team, and it keeps the training going when people join or a process changes. Onboarding AI is treated like onboarding a new employee.",
        "One-off automations are available where one team has a single painful task. The scope and rate are agreed first. A retainer is optional.",
      ]}
      first={[
        "The team on one system, before more tools",
        "Email drafts the whole desk will actually send",
        "The handoffs that several people touch",
        "A sum of the time, using your own hourly cost",
      ]}
      calculator
      faqs={[
        { q: "Will 10 admin staff save hundreds of thousands of dollars?", a: "Flow State does not state that as a fact. The worked example on this page multiplies staff, hours a week, an hourly cost you type, and 48 weeks. The total is yours. It is not a client result." },
        { q: "What matters most at this size?", a: "That the whole team is on board. Training, a shared system, and a first step easy enough to use on a normal day. An email assistant is often that step." },
        { q: "Is a one-off automation still possible in a large office?", a: "Yes. One-off automations are available. A large office does not have to take a retainer to fix one agreed task." },
      ]}
    />
  );
}
