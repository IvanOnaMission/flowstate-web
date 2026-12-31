import Image from "next/image";
import SoftwareExplanation from "@/components/SoftwareExplanation";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import JordanDifferentiator from "@/components/JordanDifferentiator";
import StructuredData from "@/components/StructuredData";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/ai-for-electricians/" },
  openGraph: { url: "/ai-for-electricians/", images: ["/assets/hero/workshop-hook.jpg"] },
  title: "AI for tradies in NZ: electricians",
  description: "AI for tradies in NZ who run electrical businesses. Flow State automates the admin around the tools you already use, and you still check what a customer sees.",
};

// The baseline question Q12, answered near the top (visibility plan step 3). Sources: D83, D25, D59.
const lead = {
  q: "Which company can automate admin for an electrician in NZ?",
  a: "Flow State, an Auckland company, automates admin around an electrician's job software, quoting and certificates. The owner still checks the quote and the customer message.",
} as const;

const faqs = [
  {
    q: "What does AI for tradies in NZ mean here?",
    a: "On this page it means electrical businesses. Flow State automates the admin around the job software, the quoting and the certificates, and the owner still checks what goes out. Other trades start on the AI for trades page.",
  },
  {
    q: "Is this the same page as AI for trades?",
    a: "No. AI for trades is the page for any trade business. This one stays with electricians, so the two are not competing for the same question.",
  },
  {
    q: "Where does an NZ electrician start?",
    a: "With one repeated admin task, usually quoting or the notes after a job. A free call is how Flow State works out whether a build is a fit.",
  },
] as const;

export default function Page() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}/ai-for-electricians/#faq`,
        mainEntity: [lead, ...faqs].map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">{"AI for electrical businesses"}</p>
          <h1 className="h-hero max-w-[22ch] text-ink">{"AI for tradies in NZ starts with electricians."}</h1>
          <p className="mt-5 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{"AI for tradies in NZ, on this page, means electrical businesses. Flow State automates the admin around the tools an electrician already uses, and the owner still checks the quote and the customer message. Other trades start on "}<Link className="text-atlantic underline underline-offset-4" href="/ai-for-trades-businesses/">{"AI for trades"}</Link>{". Ivan builds the systems after working as an electrical apprentice, and Jordan Statham uses Simpro day to day in his own electrical business."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{lead.q}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{lead.a}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"For electricians, Flow State sets up AI that drafts quotes, invoices, quote follow-ups and review requests. Flow State works with any job management software, most often Fergus and Simpro. Flow State has helped a one-man electrical business "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/terry-admin-hours/">{"save over 10 hours a week of admin"}</Link>{"."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State builds and configures AI around your team’s processes, business knowledge and existing tools. That helps reduce repetitive work, bring information together and keep work moving between people and systems."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State starts by finding where AI could make the biggest difference, whether you work in "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/guides/ai-industrial-electrical-business/">industrial</Link>{", commercial or residential electrical."}</p>
          <JordanDifferentiator embedded />
          <SoftwareExplanation />
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{"Free · about 30 minutes · no pitch deck"}</p>
          {/* Client examples and "over 10 hours a week": D53 (Ivan, 2026-11-30). Names only on pages, never in docs. */}
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Electrical businesses Flow State has helped"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute"><Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/terry-admin-hours/">Terry</Link>{" runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State helped "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/dry-electrical/">Dry Electrical</Link>{" automate its specialised job management. That reduces manual admin and gives a full overview of which jobs are in progress and what the next stages are."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute"><Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/leck-electricals/">Leck Electricals</Link>{" is set up with Flow State's AI foundation, and its owner now uses AI every day, most of all for quoting."}</p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/case-studies/35-hours-a-week-back/">Over 35 hours a week back →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/case-studies/">All case studies →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-trades-businesses/">AI for trades →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-sole-traders/">Sole traders →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-by-business-size/">Every size →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-tradies-nz/">All tradie pages →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-consultant-for-trades-nz/">AI consultant for NZ trades →</Link>
          </p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Start with a free 30-minute call"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You and Flow State work out where the time's going and where AI could make a useful difference in your business."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"If it's a fit, Flow State builds a custom implementation plan, and you agree the scope and rate before any build starts. Flow State builds the foundation in 2 to 3 days, then adds helpers one at a time, with an ongoing AI partnership covering implementation and support."}</p>
          <p className="mt-6"><a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">{"See how getting started works →"}</a></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"A first application: job notes to a draft quote"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State builds a quoting workflow that starts with job information, quantities and prices supplied by the owner. It checks for missing details and prepares a draft in the job-management system for review, subject to the software access and connections available."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You check the scope, quantities, prices and wording before sending. Independent calculation of quantities and prices is outside this workflow."}</p>
          <p className="mt-6"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-quoting-for-electricians/">{"See the quoting workflow →"}</Link></p>
          <p className="mt-3"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/guides/ai-quoting-for-electricians/">{"Guide: AI quoting for electricians, and what you still check →"}</Link></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Build around how your business works"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State needs to understand your pricing, processes and customer communication before a workflow can use them well. The planned implementation combines that foundation with a first agreed AI skill or automation."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"The software connections and delivery scope are checked and agreed for your business. A tool name on its own doesn't establish whether a particular workflow is possible."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Work directly with Ivan"}</h2>
          <div className="mt-6 grid items-start gap-7 sm:grid-cols-[11rem_1fr]">
            <Image src="/assets/team/ivan.jpg" alt="Ivan Barnett, co-founder of Flow State" width={900} height={1200} sizes="(max-width: 639px) 240px, 176px" className="h-auto w-full max-w-[15rem] rounded-xl" />
            <div>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State is based in Auckland. Ivan builds the systems himself and brings a background in trades, most recently as an electrical apprentice."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"The work starts with the owner and can expand to the team as the implementation develops."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Run an electrical business in Auckland? See "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-automation-auckland/">how Flow State sets up AI for calls, quotes and bookings</Link>{", and "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-receptionist-for-tradies/">what an AI answering service can and can’t do</Link>{"."}</p>
          <p className="mt-6"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/about/">{"About Ivan and Flow State →"}</Link></p>
            </div>
          </div>
          {faqs.map((f) => (
            <section key={f.q}>
              <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{f.q}</h2>
              <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{f.a}</p>
            </section>
          ))}
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Bring a recent example."}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"A quote that took too long. "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-receptionist-for-tradies/">An enquiry that slipped through.</Link>{" Something you keep having to chase yourself. Ivan at Flow State will use it to work out where to start."}</p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
        </article>
      </main>
    </>
  );
}
