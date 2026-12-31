import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import PageFreshness from "@/components/PageFreshness";
import SizePath from "@/components/SizePath";
import TimeSavingsExample from "@/components/TimeSavingsExample";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, site } from "@/lib/site";

const link = "inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4";

export default function SizePage({
  path,
  eyebrow,
  title,
  description,
  h1,
  answer,
  week,
  problems,
  does,
  first,
  faqs,
  calculator = false,
}: {
  path: string;
  eyebrow: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  week: readonly string[];
  problems: readonly string[];
  does: readonly string[];
  first: readonly string[];
  faqs: readonly { q: string; a: string }[];
  calculator?: boolean;
}) {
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
          <p className="eyebrow mb-5 text-atlantic">{eyebrow}</p>
          <h1 className="h-hero max-w-[18ch] text-ink">{h1}</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 max-w-measure text-[1.125rem] font-semibold leading-relaxed text-ink">{answer}</p>
          <SizePath current={path} />
          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">A typical week of admin</h2>
          {week.map((p) => <p key={p} className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{p}</p>)}
          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">Common problems</h2>
          <ul className="mt-5 grid gap-3">
            {problems.map((item) => (
              <li key={item} className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">{item}</li>
            ))}
          </ul>
          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">What Flow State does</h2>
          <ol className="mt-5 grid gap-3">
            {does.map((item, i) => (
              <li key={item} className="rounded-2xl border border-hair p-5">
                <p className="text-sm font-bold text-atlantic">{String(i + 1).padStart(2, "0")}</p>
                <p className="mt-2 text-[1.0625rem] leading-relaxed text-mute">{item}</p>
              </li>
            ))}
          </ol>
          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">What to automate first</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {first.map((item) => (
              <li key={item} className="rounded-2xl border border-hair px-5 py-4 text-[1.0625rem] leading-snug text-ink">{item}</li>
            ))}
          </ul>
          {calculator ? (
            <>
              <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">A sum you can follow</h2>
              <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
                At this size the time can add up, but only on your own numbers. The box multiplies admin staff by hours saved a week, by an hourly cost you type, by 48 weeks. It is a worked example. It is not a saving Flow State is reporting.
              </p>
              <TimeSavingsExample />
            </>
          ) : null}
          {faqs.map((f) => (
            <section key={f.q}>
              <h2 className="h-sec mb-3 mt-14 max-w-[28ch] border-t border-hair pt-9 text-ink">{f.q}</h2>
              <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{f.a}</p>
            </section>
          ))}
          <p className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            <Link className={link} href="/ai-by-business-size/">All sizes →</Link>
            <Link className={link} href="/ai-automation-cost/">AI automation cost →</Link>
            <Link className={link} href="/services/">Services →</Link>
            <Link className={link} href="/business-value-calculator/">What is your business worth without you? →</Link>
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <FreeQuizLink />
            <CallButton tone="atlantic" />
          </div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
        </article>
      </main>
    </>
  );
}
