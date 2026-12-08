import type { Metadata } from "next";
import SizePage from "@/components/SizePage";

const path = "/ai-for-a-first-admin-hire/";
const title = "AI when a trade business hires its first admin";
const description = "The first admin person holds the inbox, the quotes and the bookings. Flow State builds drafts they can check, and keeps the owner on the same records.";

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
      eyebrow="1 admin person"
      title={title}
      description={description}
      h1="AI for the first admin hire"
      answer="Hiring the first admin person moves the quotes, the inbox and the bookings off the owner and onto one desk. Flow State builds the drafts that person checks, and makes sure the owner can still see the same jobs. The work is still fairly simple. It is no longer only in the owner's head."
      week={[
        "The admin person opens the inbox, chases quotes, books the diary and turns job notes into invoices. The owner is on the tools and finds out what happened when they get back, or when they ask.",
        "A good week is one where that person is not retyping the same details into a second place. A bad week is a price or a booking that lived in a notebook, a text, or one login nobody else can open.",
      ]}
      problems={[
        "The business now has two people, and only one of them saw the customer.",
        "The admin person becomes the system. If they are sick, the office stops.",
        "The owner and the admin person can be looking at different versions of the job.",
        "The work is still close to the one-man band list, but it has to survive a handover.",
      ]}
      does={[
        "Flow State sits with both people and finds the admin that still depends on memory or on one inbox.",
        "It builds the drafts the admin person checks: emails first, then quotes, invoices, follow-ups and bookings. An email assistant is an easy first step because the person already lives in the inbox.",
        "It shows both the owner and the admin person the same screen, so the new way of working is the job, not a side project.",
        "One-off automations are available if only one task is hurting. The scope and rate are agreed before that work starts.",
      ]}
      first={[
        "A shared job record both people can open",
        "Email drafts the admin person sends",
        "Quotes that start from the notes on site",
        "Bookings that do not live in one diary",
      ]}
      faqs={[
        { q: "What should I automate when I hire my first admin person?", a: "Start with the inbox and the job record. Flow State drafts the emails and puts the job where both the owner and the admin person can see it. Quotes, invoices, follow-ups and bookings come next." },
        { q: "Does the owner still need to use the software?", a: "Yes, enough to see the same jobs. If the admin person is the only login, the business is back to one person holding everything." },
        { q: "Is this the point where everyone must be on one cloud system?", a: "The owner and the one admin person already need the same data. The harder version of that problem starts when a second admin person joins. That is the growing office." },
      ]}
    />
  );
}
