import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import { callPromise } from "@/lib/site";

const image = "/assets/hero/workshop-hook.jpg";

export function caseMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, images: [image] },
  };
}

/** A case study uses only sentences already published on the site. */
export default function CaseStudy({ title, lede }: { title: string; lede: string }) {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">Case study</p>
          <h1 className="h-hero max-w-[22ch] text-ink">{title}</h1>
          <p className="mt-6 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{lede}</p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-electricians/">AI for NZ electricians →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/services/#business-essentials">Business Essentials →</Link>
          </p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
        </article>
      </main>
    </>
  );
}
