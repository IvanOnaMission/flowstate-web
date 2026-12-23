import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import PageFreshness from "@/components/PageFreshness";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, site } from "@/lib/site";

const path = "/ai-for-tradies-nz/";
const title = "Guides and pages for NZ tradies";
const description = "An index of Flow State's pages for New Zealand tradies. AI for trades and AI for tradies in NZ are the two answers. This page is the map.";

const sections = [
  {
    href: "/ai-use-cases-for-trades/",
    title: "AI use cases for trades",
    body: "A priority list of automations, from enquiry texts to certificates. Red means do these first. Most are already running in real trades businesses.",
  },
  {
    href: "/built-in-ai-vs-connected-ai/",
    title: "Built-in AI vs connected external AI",
    body: "What Fergus, Simpro, AroFlo, ServiceM8, Tradify and Xero AI can see, and where a connected setup uses the rest of the business.",
  },
  {
    href: "/ai-consultant-for-trades-nz/",
    title: "An AI consultant for NZ trades",
    body: "What Flow State sets up, how a build starts, and who it is for. Business Essentials is the starting build.",
  },
  {
    href: "/ai-for-electricians/",
    title: "AI for NZ electricians",
    body: "Admin automation for New Zealand electricians, industrial, commercial or residential, with the case studies and the quoting workflow.",
  },
  {
    href: "/guides/best-ai-tools-for-nz-electricians/",
    title: "Best AI tools for NZ electricians",
    body: "Certificate apps, AI phone answering, and the admin around Fergus or Simpro. Three different jobs.",
  },
  {
    href: "/guides/ai-quoting-for-electricians/",
    title: "AI quoting for electricians",
    body: "What a quoting workflow can prepare, the inputs it needs, and the review that stays with the owner.",
  },
  {
    href: "/guides/where-to-start-with-ai/",
    title: "Where an electrical business should start",
    body: "Pick one repeated task, brief AI like an employee, then test and keep the checks with you.",
  },
  {
    href: "/guides/job-software-or-custom-ai/",
    title: "Job software or custom AI",
    body: "The job software runs the job. Custom AI takes on the retyping, the photos, the invoices and the notes around it.",
  },
  {
    href: "/guides/ai-industrial-electrical-business/",
    title: "AI around industrial electrical work",
    body: "AI for the repetitive processes around a team's technical work. The team keeps the technical decisions.",
  },
  {
    href: "/guides/ai-for-builders-nz/",
    title: "AI for NZ builders and tradies",
    body: "Which admin a builder, plumber or electrician can hand to AI today, and what stays with the owner.",
  },
  {
    href: "/fergus-automation/",
    title: "Fergus automation",
    body: "What Flow State can do with Fergus, what the Fergus API cannot do, and why the gain is the connection to the rest of the business.",
  },
  {
    href: "/simpro-automation/",
    title: "Simpro automation",
    body: "Quotes, invoices, suppliers and stock through Simpro, and the same point: the AI needs the rest of the tools as well.",
  },
  {
    href: "/case-studies/",
    title: "Case studies",
    body: "Hours back, jobs in view, and quoting in daily use. One study is Jordan Statham's own electrical business, and the page says so.",
  },
  {
    href: "/case-studies/35-hours-a-week-back/",
    title: "Over 35 hours a week of admin automated",
    body: "The outcome from Jordan Statham's own electrical business: quotes almost fully built, an assistant with its own email and phone, and 150 reviews in three months.",
  },
  {
    href: "/case-studies/terry-admin-hours/",
    title: "Over 10 hours a week back",
    body: "Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin.",
  },
  {
    href: "/case-studies/dry-electrical/",
    title: "Jobs in view at Dry Electrical",
    body: "Flow State helped Dry Electrical automate its specialised job management, so the owner can see which jobs are in progress and what comes next.",
  },
  {
    href: "/case-studies/leck-electricals/",
    title: "Quoting in daily use at Leck Electricals",
    body: "Leck Electricals is set up with Flow State's AI foundation, and the owner uses AI every day, most of all for quoting.",
  },
  {
    href: "/services/#business-essentials",
    title: "Business Essentials",
    body: "The starting build is priced by the size of the business and the scope, from what the problem is costing you. A retainer after that is optional. A free call comes first.",
  },
] as const;

const faqs = [
  {
    q: "Which page should a NZ tradie read first?",
    a: "Electricians should read AI for tradies in NZ first. Any other trade should read AI for trades. If you already know which job eats your evenings, go straight to the use-case list, and if you run Fergus or Simpro, go to the page for that software.",
  },
  {
    q: "Which page covers who sets the AI up?",
    a: "An AI consultant for NZ trades. It covers what Flow State sets up, how getting started works and who does the work. The case studies show what is running in electrical businesses so far.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/hero/workshop-hook.jpg"] },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}${path}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">For tradies</p>
          <h1 className="h-hero max-w-[16ch] text-ink">A map of the pages for NZ tradies</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 max-w-measure text-[1.125rem] font-semibold leading-relaxed text-ink">
            This page is the map, not the answer. <Link className="text-atlantic underline underline-offset-4" href="/ai-for-trades-businesses/">AI for trades</Link> is for any trade business. <Link className="text-atlantic underline underline-offset-4" href="/ai-for-electricians/">AI for tradies in NZ</Link> is for electricians. The links below are the guides, use cases and case studies already on the site.
          </p>
          <div className="mt-8 grid gap-4">
            {sections.map((item) => (
              <article key={item.href} className="rounded-2xl border border-hair bg-white p-5">
                <h2 className="text-lg font-bold text-ink">
                  <Link className="underline decoration-atlantic/30 underline-offset-4 hover:decoration-atlantic" href={item.href}>{item.title}</Link>
                </h2>
                <p className="mt-2 text-[1.02rem] leading-relaxed text-mute">{item.body}</p>
              </article>
            ))}
          </div>

          {faqs.map((f) => (
            <section key={f.q}>
              <h2 className="h-sec mb-3 mt-14 max-w-[28ch] border-t border-hair pt-9 text-ink">{f.q}</h2>
              <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{f.a}</p>
            </section>
          ))}

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            <FreeQuizLink />
            <CallButton tone="atlantic" />
          </div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
        </article>
      </main>
    </>
  );
}
