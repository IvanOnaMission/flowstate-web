import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import PageFreshness from "@/components/PageFreshness";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, site } from "@/lib/site";

const path = "/ai-for-trades-businesses/";
const title = "AI for trades";
const description = "AI for trades means the repeated admin, not the tools. Flow State sets that up around the job software a New Zealand trade business already uses.";

const faqs = [
  {
    q: "What is AI for trades?",
    a: "It is software taking the repeated office work: the enquiry, the draft quote, the follow-up, the review request. The owner still checks prices and anything a customer would see. Flow State builds that around Fergus, Simpro or whatever job software is already in use.",
  },
  {
    q: "Is AI for trades the same as AI for electricians?",
    a: "No. This page is for any trade. Electricians have their own page, AI for tradies in NZ, because the certificates, the quoting and the job software questions are different there.",
  },
  {
    q: "Does AI for trades replace the job software?",
    a: "No. The job software keeps the job. Flow State connects it to email, files and the way the business runs. An electrical business and a welding shop can share that pattern and still keep their own system.",
  },
  {
    q: "Where should a trade business start?",
    a: "Start with one repeated task the owner is still doing. The use-case list ranks those. A free call is how Flow State works out whether a build is a fit.",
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
          <p className="eyebrow mb-5 text-atlantic">For every trade</p>
          <h1 className="h-hero max-w-[18ch] text-ink">AI for trades businesses in New Zealand</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 max-w-measure text-[1.125rem] font-semibold leading-relaxed text-ink">
            AI for trades is the admin a trade business repeats: enquiries, draft quotes, follow-ups and review requests. Flow State builds that around the job software you already use, and you still check what a customer would see. Electricians should start on <Link className="text-atlantic underline underline-offset-4" href="/ai-for-electricians/">AI for tradies in NZ</Link>.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            {site.entity} The same shape of work shows up in electrical businesses and in welding. The job card stays in Fergus, Simpro or the system you have. The gain is connecting that card to email, files and how the office actually runs.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            <li className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">One repeated task first, not a new software pile</li>
            <li className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">The owner still approves prices and customer messages</li>
            <li className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">Fergus and Simpro keep the job record</li>
            <li className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">Electricians have a separate page, so the two do not compete</li>
          </ul>
          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">Where to read next</h2>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-by-business-size/">AI by business size →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-tradies-nz/">All tradie pages →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-use-cases-for-trades/">Use cases for trades →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/guides/ai-for-builders-nz/">AI for builders →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/guides/where-to-start-with-ai/">Where an electrical business can start with AI →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/fergus-automation/">Fergus API →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/simpro-automation/">Simpro →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/blog/fergus-ai-whats-still-manual/">Fergus AI →</Link>
          </p>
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
