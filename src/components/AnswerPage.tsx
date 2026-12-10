import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import Rich from "@/components/Rich";
import Reveal from "@/components/Reveal";
import { site, callPromise } from "@/lib/site";
import { answerPages, answersPublished } from "@/lib/answers";
import { plain } from "@/lib/post-rules";
import { LastUpdated, articleFields } from "@/components/PageFreshness";
import { pageDates } from "@/lib/page-dates";

/** An answer paragraph may hold [text](href) links. */
export type Answer = { q: string; a: readonly string[] };

type Props = {
  title: string;
  description: string;
  path: string;
  /** First published date (yyyy-mm-dd) when it differs from the batch-1 date. */
  published?: string;
  /** Last modified date from git. When set, the page shows Last updated. */
  modified?: string;
  sections: readonly Answer[];
};

const image = "/assets/hero/workshop-hook.jpg";

/** Page metadata in the same shape as the guides: a page's openGraph replaces the layout's, so images go in every time. */
export function answerMetadata({ title, description, path }: Pick<Props, "title" | "description" | "path">): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
  };
}

// NZ time zone, or a UTC build shows the day before.
const showDate = (d: string) => new Date(`${d}T12:00:00+13:00`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "Pacific/Auckland" });

/**
 * A page that answers a few customer questions in Ivan's words. Each H2 is the question as a
 * customer (or an AI assistant) would ask it, so the answer under it can be quoted on its own.
 */
export default function AnswerPage({ title, description, path, sections, published = answersPublished, modified }: Props) {
  const related = answerPages.filter((p) => p.href !== path);
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${site.url}${path}#article`,
        headline: title,
        description,
        ...(modified
          ? articleFields(path)
          : {
              datePublished: published,
              dateModified: pageDates[path]?.modified ?? published,
              author: { "@type": "Person", name: "Ivan Barnett", jobTitle: "Founder of Flow State", url: `${site.url}/about/` },
              publisher: { "@type": "Organization", name: site.name, "@id": `${site.url}/#organization` },
            }),
        mainEntityOfPage: `${site.url}${path}`,
        image: `${site.url}${image}`,
      }} />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}${path}#faq`,
        mainEntity: sections.map((s) => ({
          "@type": "Question",
          name: s.q,
          acceptedAnswer: { "@type": "Answer", text: s.a.map(plain).join(" ") },
        })),
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <h1 className="h-hero max-w-[24ch] text-ink">{title}</h1>
          <p className="mt-6 text-small text-mute">By Ivan Barnett · {showDate(published)}</p>
          {modified ? <LastUpdated path={path} /> : null}
          <p className="mt-6 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{site.entity}</p>
          <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{description}</p>
          {sections.map((s) => (
            <section key={s.q}>
              <Reveal as="h2" variant="wipe" className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{s.q}</Reveal>
              {s.a.map((p) => (
                <p key={p} className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute"><Rich text={p} /></p>
              ))}
            </section>
          ))}
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <CallButton tone="atlantic" />
            <a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">See how getting started works</a>
          </div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
          <h2 className="mt-14 border-t border-hair pt-9 text-xl font-bold text-ink">More answers</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            <li><Link className="flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/questions/">All questions tradies ask about AI →</Link></li>
            {related.map((p) => (
              <li key={p.href}><Link className="flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href={p.href}>{p.label} →</Link></li>
            ))}
          </ul>
        </article>
      </main>
    </>
  );
}
