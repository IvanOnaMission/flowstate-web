import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import PageFreshness from "@/components/PageFreshness";
import { site } from "@/lib/site";

const path = "/guides/best-ai-tools-for-nz-electricians/";
const title = "Best AI tools for NZ electricians (2026 guide)";
const description = "Three kinds of tool NZ electricians actually use: certificate apps, AI phone answering, and the admin around Fergus or Simpro. Where Flow State fits.";

const faqs = [
  {
    q: "Where should an NZ electrician start with AI tools?",
    a: "Start with whatever is slowing the business down the most. On-site certificates, the phone, and the admin around the job software are different jobs, so the useful tool depends on which one is eating the time.",
  },
  {
    q: "Does Flow State replace Fergus or Simpro?",
    a: "No. The job software runs the job, and Flow State takes on the repetitive work around it. The AI works best when it is connected to the job software and the rest of the business.",
  },
  {
    q: "Can AI answer the phone while an electrician is on site?",
    a: "AI can answer and take the details, then you or the office call back and book it. The way Flow State sets things up, the AI captures the job and puts it in front of you, and you say yes.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/hero/workshop-hook.jpg"] },
};

const h2 = "mt-14 max-w-[34ch] border-t border-hair pt-9 text-2xl font-bold text-ink";
const p = "mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute";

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
          <p className="eyebrow mb-5 text-atlantic">Guide</p>
          <h1 className="h-hero max-w-[22ch] text-ink">{title}</h1>
          <p className="mt-6 text-small text-mute">By Ivan Barnett</p>
          <PageFreshness path={path} headline={title} description={description} />
          <p className={`mt-6 font-semibold text-ink ${p}`}>These are not a ranked list. They are three different jobs, and the useful tool is the one that matches the job eating the time.</p>

          <h2 className={h2}>On-site compliance and certificate apps</h2>
          <p className={p}>These apps are for the paperwork done on site: certificates of compliance, electrical safety certificates and records of inspection. They are not job-management systems, and Flow State does not replace them.</p>
          <p className={p}><a className="font-semibold text-atlantic underline underline-offset-4" href="https://certmate.co.nz/">CertMate</a> is electrical compliance software for New Zealand electricians. Its site says you can create, sign, send and store certificates of compliance, electrical safety certificates and records of inspection, and keep filling them in when the phone is offline.</p>
          <p className={p}><a className="font-semibold text-atlantic underline underline-offset-4" href="https://www.certifi.co.nz/">CERTIFi</a> is a New Zealand compliance app. Its site says electricians create and send COCs, ESCs and ROIs on site, including when the phone is offline, and that the records are stored.</p>

          <h2 className={h2}>AI receptionists and phone answering</h2>
          <p className={p}>Flow State&apos;s own position is a backstop, not a replacement for a person. <Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-receptionist-for-tradies/">AI receptionist and phone answering</Link> sets out that view: take the details, then ring the customer back. Jordan covers <Link className="font-semibold text-atlantic underline underline-offset-4" href="/blog/ai-receptionist-when-it-gets-it-wrong/">what happens when an AI receptionist gets a call wrong</Link>.</p>
          <p className={p}><a className="font-semibold text-atlantic underline underline-offset-4" href="https://www.goodcall.com/">Goodcall</a>&apos;s site says its AI phone agent answers calls, takes the caller&apos;s details, and can book a time or send the lead by text and email.</p>
          <p className={p}><a className="font-semibold text-atlantic underline underline-offset-4" href="https://smith.ai/ai-receptionist">Smith.ai</a>&apos;s site says its AI receptionist answers and qualifies calls, and that a person can take over when a call needs one.</p>

          <h2 className={h2}>Back-office and job-software automation</h2>
          <p className={p}>This is the admin around the job: quotes, follow-ups, invoices and the notes that still land on the owner after the job software has the job. This is where Flow State sits.</p>
          <p className={p}><a className="font-semibold text-atlantic underline underline-offset-4" href="https://fergus.com/nz/">Fergus</a> is job management software for trade businesses. Its site says it brings quoting, scheduling, job tracking, invoicing and payments into one place, and that completed invoices can sync to Xero. <Link className="font-semibold text-atlantic underline underline-offset-4" href="/fergus-automation/">Fergus automation</Link> is how Flow State connects that to the rest of the business.</p>
          <p className={p}><a className="font-semibold text-atlantic underline underline-offset-4" href="https://www.simprogroup.com/industries/electrical-software">Simpro</a> is job management software for electrical contractors. Its site says office and field teams share quoting, scheduling, job updates and invoicing in one system. <Link className="font-semibold text-atlantic underline underline-offset-4" href="/simpro-automation/">Simpro automation</Link> covers what Flow State builds around it.</p>
          <p className={p}><Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-for-electricians/">Flow State</Link> builds AI around a team&apos;s processes, knowledge and existing tools, so the repetitive work around the job software is drafted for the owner to approve. The starting build is <Link className="font-semibold text-atlantic underline underline-offset-4" href="/services/#business-essentials">Business Essentials</Link>.</p>

          <h2 className={h2}>Questions</h2>
          {faqs.map((f) => (
            <div key={f.q} className="mt-8">
              <h3 className="max-w-[40ch] text-lg font-bold text-ink">{f.q}</h3>
              <p className="mt-3 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{f.a}</p>
            </div>
          ))}

          <div className="mt-12"><CallButton tone="atlantic" /></div>
        </article>
      </main>
    </>
  );
}
