import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import { callPromise } from "@/lib/site";

const path = "/case-studies/conduction-company/";
const title = "Conduction Company: almost 700 Google reviews";
const description = "Conduction Company is Jordan Statham's own electrical business, not a Flow State client. It has almost 700 Google reviews after about 5 years of automation.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/team/jordan.jpg"] },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">Jordan&apos;s own business</p>
          <h1 className="h-hero max-w-[20ch] text-ink">{title}</h1>
          <p className="mt-6 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">
            Conduction Company is Jordan Statham&apos;s own electrical business. It is the proving ground for Flow State, not a paying client. It has almost 700 Google reviews.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Jordan has been automating it for about 5 years. It runs on Simpro, and it is fully automated through Simpro. The AI pulls supplier pricing into his catalogue and builds pre-builds. He saves over 35 hours a week of manual admin.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Quotes come back almost fully built. An AI assistant has its own email address and phone line. A review system added 150 reviews in three months. New AI tools get tested here first, before they go into a client&apos;s business.
          </p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/jordan-statham/">About Jordan Statham →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/simpro-automation/">Simpro automation →</Link>
          </p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
        </article>
      </main>
    </>
  );
}
