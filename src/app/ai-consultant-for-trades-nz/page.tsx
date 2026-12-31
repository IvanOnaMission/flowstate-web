import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import PageFreshness from "@/components/PageFreshness";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, site } from "@/lib/site";

const path = "/ai-consultant-for-trades-nz/";
const title = "AI consultant for NZ trades";
const description = "What an AI consultant does for a New Zealand trades business, what Flow State sets up, and how a build starts. You still approve customer-facing work.";

const faqs = [
  {
    q: "What does an AI consultant do for a trades business?",
    a: "They find the repetitive admin and set up helpers around the software the business already uses. Flow State starts with a call, writes a plan, and connects the job software and Xero in the owner's name. The owner still checks anything a customer would see.",
  },
  {
    q: "What does Flow State set up?",
    a: "Email and quoting helpers, follow-up, and connections to job software such as Fergus or Simpro, plus Xero. The AI can draft from the business's own prices and notes. Fergus's own AI stays inside Fergus. Flow State connects the tools around it.",
  },
  {
    q: "How does getting started work?",
    a: "A free call of about 30 minutes, then a plan if it is a fit. Business Essentials, the starting build, is priced by the size of the business and the scope. A retainer after that is optional. The foundation takes 2 to 3 days, then helpers are added one at a time.",
  },
  {
    q: "Who is it for?",
    a: "New Zealand electrical businesses, industrial, commercial or residential, and other trades. The work starts with the owner and can expand to the team. Terry's one-man electrical business is one of the case studies.",
  },
  {
    q: "Why someone who has been on the tools?",
    a: "Ivan Barnett, co-founder of Flow State, spent four years in the trades, most recently as an electrical apprentice. Jordan Statham, the other co-founder, looks after strategy and has been automating his own electrical business for five years.",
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
          <p className="eyebrow mb-5 text-atlantic">For trade businesses</p>
          <h1 className="h-hero max-w-[18ch] text-ink">An AI consultant for a New Zealand trades business</h1>
          <PageFreshness path={path} headline="An AI consultant for a New Zealand trades business" description={description} />
          <p className="mt-6 max-w-measure text-[1.125rem] font-semibold leading-relaxed text-ink">
            An AI consultant for a trades business finds the repetitive admin and sets up helpers around the software the business already uses. Flow State does that work for New Zealand trades. It starts with a call and a plan, then connects job software and Xero in the owner&apos;s name. The owner still checks anything a customer would see.
          </p>

          <h2 className="h-sec mb-3 mt-14 max-w-[28ch] border-t border-hair pt-9 text-ink">What does an AI consultant do for a trades business?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{faqs[0].a}</p>

          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">What does Flow State set up?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{faqs[1].a}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">The list of those automations is on <Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-use-cases-for-trades/">AI use cases for trades</Link>. How that differs from the AI inside Fergus, Simpro and the other job systems is on <Link className="font-semibold text-atlantic underline underline-offset-4" href="/built-in-ai-vs-connected-ai/">built-in AI vs connected external AI</Link>.</p>

          <h2 className="h-sec mb-3 mt-14 max-w-[22ch] border-t border-hair pt-9 text-ink">How does getting started work?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{faqs[2].a} The scope and rate are agreed before any build starts.</p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/services/#business-essentials">Business Essentials →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/blog/key-person-risk-in-ai-automations/">If the person who built your automations leaves →</Link>
          </p>

          <h2 className="h-sec mb-3 mt-14 max-w-[16ch] border-t border-hair pt-9 text-ink">Who is it for?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{faqs[3].a} Outcomes already on the site include over 10 hours a week back for Terry, a full view of jobs for Dry Electrical, and daily quoting use at Leck Electricals.</p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/case-studies/">Case studies →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-electricians/">AI for NZ electricians →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-a-growing-office/">AI for a growing office →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-five-plus-admin/">AI for five or more admin staff →</Link>
          </p>

          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">Why someone who has been on the tools?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{faqs[4].a} The systems are built by someone who has seen the admin from the job, not only from an office.</p>
          <p className="mt-5"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/about/">About Ivan and Flow State →</Link></p>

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
