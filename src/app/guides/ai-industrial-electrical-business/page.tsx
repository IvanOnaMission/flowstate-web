import type { Metadata } from "next";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import { LastUpdated, articleFields } from "@/components/PageFreshness";

const title = "AI for the work around industrial electrical projects.";
const description = "Flow State builds AI workflows around your processes and existing software. Your team reviews the output and keeps control of technical decisions.";
const path = "/guides/ai-industrial-electrical-business/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/guides/industrial-handover.webp"] },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `https://flowstate.net.nz${path}#article`,
        headline: title,
        description,
        ...articleFields(path),
        mainEntityOfPage: `https://flowstate.net.nz${path}`,
        image: "https://flowstate.net.nz/assets/guides/industrial-handover.webp",
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article>
          <h1 className="max-w-[30ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.1] tracking-tight text-ink">{title}</h1>
          <p className="mt-6 text-small text-mute">By Ivan Barnett</p>
          <LastUpdated path={path} />
          <p className="mt-7 max-w-measure text-xl leading-relaxed text-mute">Flow State builds AI for the repetitive processes around your team&apos;s technical work:</p>
          <ul className="mt-9 grid gap-4 sm:grid-cols-2">
            {[
              ["Project updates", "Turn job notes into clear progress summaries."],
              ["Handovers and invoicing", "Gather photos, records and outstanding items."],
              ["Tender preparation", "Organise documents and flag information for the estimator to review."],
              ["Business knowledge", "Find the right procedure or past job information without hunting through folders."],
            ].map(([heading, detail]) => (
              <li key={heading} className="rounded-xl border border-hair bg-sky/20 p-6">
                <h2 className="text-xl font-semibold text-atlantic">{heading}</h2>
                <p className="mt-3 text-lg leading-relaxed text-mute">{detail}</p>
              </li>
            ))}
          </ul>
          <figure className="mt-10 overflow-hidden rounded-2xl border border-hair">
            <Image src="/assets/guides/industrial-handover.webp" alt="Illustrative workflow: scattered site photos, notes and project documents become an organised handover pack for review." width={1774} height={887} sizes="100vw" className="h-auto w-full" />
          </figure>
          {/* Added 2026-12-08 for D30 (issue 190). Sources: Q6, Q9, Q14, Q17, Q18, Q19 with D15, D25 (a, b, d, m, p), D39, D54 (a, b), D59 (c). */}
          <h2 className="mt-14 max-w-[34ch] border-t border-hair pt-9 text-2xl font-bold text-ink">What stays with your team</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Flow State&apos;s AI drafts and organises. It does not make technical decisions. Anything written for a customer or a client is a draft that you approve before it goes anywhere, and anything the AI can&apos;t price is marked CHECK instead of guessed. Signing off compliance paperwork stays with a person.</p>
          <h2 className="mt-12 max-w-[34ch] text-2xl font-bold text-ink">Where it helps less</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">The AI works best on repeatable work. Big tender-style jobs still need your estimator&apos;s judgement, so the help with tenders on this page is about getting documents organised and flagging information for the estimator to review, not about setting the price.</p>
          <h2 className="mt-12 max-w-[34ch] text-2xl font-bold text-ink">Do we have to change our software?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">No. Flow State builds on the job software and Xero you already use, and the system runs on your own accounts, so you own it. It also connects your emails, calendar and business knowledge, so the AI has the context of the whole business instead of one program&apos;s view of it.</p>
          <h2 className="mt-12 max-w-[34ch] text-2xl font-bold text-ink">How does it start?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">With a 30-minute call to work out what the business needs most and what its priorities are, so Flow State can pick the AI that suits it. If it is a fit, the foundation takes 2 to 3 days: accounts set up in your name, your job software and Xero connected, and an AI brain loaded with your prices, rules and processes. Helpers are then built one at a time, and each is tested on real past jobs before it goes live.</p>
          <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Once the build starts, Flow State needs your price list, some past quotes and invoices, and access to your job software and Xero, which you log into yourself. So far Flow State has built for electrical businesses.</p>
          <h2 className="mt-12 max-w-[35ch] text-2xl font-bold text-ink">Start with whatever takes the most time in your business.</h2>
          <p className="mt-6 max-w-measure text-xl leading-relaxed text-mute">{description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <CallButton tone="atlantic" />
            <a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">See how getting started works</a>
          </div>
        </article>
      </main>
    </>
  );
}
