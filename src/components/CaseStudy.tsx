import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import { callPromise } from "@/lib/site";
import PageFreshness, { type PageAuthor } from "@/components/PageFreshness";

const image = "/assets/hero/workshop-hook.jpg";

export function caseMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
  };
}

export type HowStep = { title: string; body: string };

/** A case study leads with the outcome, then how Flow State did it. */
export default function CaseStudy({
  eyebrow = "Case study",
  title,
  lede,
  outcomes,
  after,
  how,
  close,
  path,
  author = "ivan",
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  outcomes?: readonly string[];
  after?: readonly string[];
  how?: readonly HowStep[];
  close?: string;
  path?: string;
  author?: PageAuthor;
}) {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">{eyebrow}</p>
          <h1 className="h-hero max-w-[22ch] text-ink">{title}</h1>
          {path ? <PageFreshness path={path} headline={title} author={author} /> : null}
          {lede ? <p className="mt-6 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{lede}</p> : null}
          {outcomes && outcomes.length > 0 ? (
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {outcomes.map((item) => (
                <li key={item} className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">{item}</li>
              ))}
            </ul>
          ) : null}
          {after?.map((p) => (
            <p key={p} className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{p}</p>
          ))}
          {how && how.length > 0 ? (
            <>
              <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">How Flow State did it</h2>
              <ol className="mt-6 grid gap-4">
                {how.map((step, i) => (
                  <li key={step.title} className="rounded-2xl border border-hair p-5">
                    <p className="text-sm font-bold text-atlantic">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 text-lg font-bold text-ink">{step.title}</h3>
                    <p className="mt-2 text-[1.0625rem] leading-relaxed text-mute">{step.body}</p>
                  </li>
                ))}
              </ol>
            </>
          ) : null}
          {close ? (
            <>
              <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">What this means for your business</h2>
              <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{close}</p>
            </>
          ) : null}
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-electricians/">AI for NZ electricians →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/services/#business-essentials">Business Essentials →</Link>
          </p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
          <p className="mt-2"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/contact/">Rather not book a time? Leave your details{"\u00a0"}→</Link></p>
        </article>
      </main>
    </>
  );
}
