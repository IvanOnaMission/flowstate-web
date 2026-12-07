import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import PageFreshness from "@/components/PageFreshness";
import SizePath from "@/components/SizePath";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { businessSizes } from "@/lib/business-sizes";
import { callPromise, site } from "@/lib/site";

const path = "/ai-by-business-size/";
const title = "AI for trade businesses at every size";
const description = "How the admin problems change as a New Zealand trade business grows, and how Flow State finds and builds the fix at each size.";

const faqs = [
  {
    q: "Does the same AI setup fit a one-man band and a large office?",
    a: "No. A sole trader can automate a lot of the same admin quickly, because one person does the quotes, the invoices and the inbox. Once admin staff are added, the work is more custom, and everyone has to share the same software. Flow State looks at the size first.",
  },
  {
    q: "What does Flow State mean by an AI partner?",
    a: "Flow State onboards AI the way a business onboards a new employee: the context, the tools, the skills and the people. A login on its own is not enough. Most people want to do the job and go home, so the new way of working has to be easy.",
  },
  {
    q: "Where has Flow State done this work?",
    a: "Flow State is trained on Jordan Statham's electrical business, which has been automating for five years. Ivan and Jordan have spent about a year putting AI into trades businesses, from one-man bands up to 60-person companies. That is the range of the work, not a list of results.",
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
          <p className="eyebrow mb-5 text-atlantic">By business size</p>
          <h1 className="h-hero max-w-[16ch] text-ink">AI for trade businesses at every size</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 max-w-measure text-[1.125rem] font-semibold leading-relaxed text-ink">
            A one-man band and a 10 person office do not have the same admin problem. Flow State finds where AI helps at the size you are now, builds that, and trains the people who have to use it.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            The early stage is a simple business, so a lot of the admin can be automated: quotes, invoices, emails, follow-ups and job booking. As the business and the admin staff grow, the problems get bigger, more complex, and more particular to that company. Once there is more than one admin person, everyone needs the same software, hosted so each person can open the same data. At 5 or more admin staff, training and onboarding become the work. At 10 or more, the whole team has to be on board, or the tools sit unused.
          </p>
          <SizePath current={path} />
          <ul className="mt-6 grid gap-3">
            {businessSizes.map((stage) => (
              <li key={stage.href} className="rounded-2xl border border-hair px-5 py-4">
                <Link className="text-[1.0625rem] font-bold text-ink underline decoration-atlantic/30 underline-offset-4 hover:decoration-atlantic" href={stage.href}>{stage.name}</Link>
                <p className="mt-1 text-[1.02rem] leading-relaxed text-mute">{stage.line}</p>
              </li>
            ))}
          </ul>
          <h2 className="h-sec mb-3 mt-14 max-w-[22ch] border-t border-hair pt-9 text-ink">Flow State is the AI partner</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Flow State onboards AI the way a company onboards a new employee. The new arrival needs the context of how the business runs, the tools it should use, the skills for the job, and an introduction to the people. Handing the team a login is not that.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Most people in the office do not want a project called AI. They want to do the job and go home. So the first step has to be easy. An email assistant is often that step: it drafts, and a person still sends. One-off automations are available as well. A monthly retainer is optional, not required.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Flow State is trained on Jordan Statham&apos;s electrical business, which has been automating for five years. Ivan and Jordan have spent about a year putting AI into trades businesses, from one-man bands up to 60-person companies. The <Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-automation-cost/">cost page</Link> has the published starting price. The <Link className="font-semibold text-atlantic underline underline-offset-4" href="/ai-for-ten-plus-admin/">10 or more page</Link> has a sum you can fill in yourself. It is not a result.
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
          <p className="mt-3 text-small text-mute">{site.entity}</p>
        </article>
      </main>
    </>
  );
}
