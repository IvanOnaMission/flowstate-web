import type { Metadata } from "next";
import SizePage from "@/components/SizePage";

const path = "/ai-for-sole-traders/";
const title = "AI for sole trader electricians in NZ";
const description = "Automation for a small electrical business run by one person. Flow State takes the quotes, invoices, emails, follow-ups and job booking off the owner's night.";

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
      eyebrow="One-man band"
      title={title}
      description={description}
      h1="AI for a sole trader on the tools"
      answer="AI for sole trader electricians in NZ is usually the same short list: quotes, invoices, emails, follow-ups and job booking. The business is simple, so Flow State can automate a lot of that admin without a long custom build. You still check what a customer would see."
      week={[
        "The week is the van, then the paperwork. Quotes get written at night. Invoices wait until the job is already a memory. A follow-up sits in the inbox because the next call came in. Booking the next job means stopping the one in front of you.",
        "There is no office person to catch it. Automation for a small electrical business starts there, on the repeated admin, not on a new piece of software for its own sake.",
      ]}
      problems={[
        "The owner is the only one who knows the price, the customer and what was said on site.",
        "Emails and missed calls pile up while the tools are in hand.",
        "Quotes and invoices happen after hours, so they slip.",
        "A follow-up depends on remembering, and the next job overwrites it.",
      ]}
      does={[
        "Flow State looks at the week and picks the admin that costs the most time. For a one-man band that is often the inbox and the quote.",
        "It builds the drafts around the job software and the email you already use. An email assistant is a strong first step: it drafts, and you still send.",
        "The setup is simpler, because only one person has to use it. The new way of working has to be easier than the old one, or it will not get used at the end of the day.",
        "One-off automations are available. The scope and rate are agreed before that work starts. A retainer after the starting build is optional.",
      ]}
      first={[
        "Email drafts you approve",
        "Quotes from the job notes",
        "Invoices after the work is done",
        "Follow-ups that do not rely on memory",
        "Job booking without stopping the tools",
      ]}
      faqs={[
        { q: "Is AI worth it for a sole trader electrician in NZ?", a: "Yes, when it takes a repeated admin task off the owner. Flow State starts with quotes, invoices, emails, follow-ups or job booking, and the owner still checks anything a customer would see." },
        { q: "What is automation for a small electrical business?", a: "It is the office work around the job, done as drafts the owner approves. It is not a replacement for being on the tools, and it is not a new job system for its own sake." },
        { q: "Do I need an admin person before this is useful?", a: "No. A one-man band is the simple case. The same jobs get harder once admin staff are added. That next stage is the first admin hire." },
      ]}
    />
  );
}
