import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import PageFreshness from "@/components/PageFreshness";

const path = "/case-studies/";
const title = "AI automation case studies for NZ electricians";
const description = "Outcomes from Flow State: hours back, jobs in view, and quoting in daily use, including Jordan Statham's own electrical business.";

const studies = [
  {
    href: "/case-studies/35-hours-a-week-back/",
    title: "How Jordan Statham saved over 35 hours a week on admin",
    body: "Jordan Statham's own electrical business, not a client. Quotes almost fully built, plus 150 reviews in three months.",
  },
  {
    href: "/case-studies/terry-admin-hours/",
    title: "How a sole trader electrician saved over 10 hours a week",
    body: "Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin.",
  },
  {
    href: "/case-studies/dry-electrical/",
    title: "How Dry Electrical tracks jobs in progress",
    body: "Flow State helped Dry Electrical automate its specialised job management.",
  },
  {
    href: "/case-studies/leck-electricals/",
    title: "How Leck Electricals uses AI for quoting",
    body: "Leck Electricals is set up with Flow State's AI foundation.",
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
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">Proof</p>
          <h1 className="h-hero max-w-[16ch] text-ink">{title}</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            See how electrical businesses use AI to prepare quotes, track jobs and save time on admin. The first example comes from Jordan Statham&apos;s own business. The other three are client projects.
          </p>
          <ul className="mt-10 grid gap-4">
            {studies.map((s) => (
              <li key={s.href} className="rounded-2xl border border-hair p-[clamp(1.25rem,2vw,1.75rem)]">
                <h2 className="text-xl font-bold text-ink">
                  <Link className="underline decoration-atlantic/30 underline-offset-4 hover:decoration-atlantic" href={s.href}>{s.title}</Link>
                </h2>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute">{s.body}</p>
              </li>
            ))}
          </ul>
          <h2 className="h-sec mt-12 text-ink">Flow State’s Google reviews</h2>
          <p className="mt-4 max-w-measure leading-relaxed text-mute">
            On 22 December 2026, all three reviews on our Google profile gave Flow State five stars.
            Tezza described how adding AI to Xero and Outlook made daily work easier.
            Elish Barnett reported faster workflows. Jordan Statham, our partner at Flow State,
            described the phone and website assistants he uses in his electrical business.
          </p>
          <a className="mt-3 inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="https://maps.google.com/?cid=3743371768875082870">Read the reviews on Google Maps →</a>
          <p className="mt-8">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/jordan-statham/">About Jordan Statham →</Link>
          </p>
        </article>
      </main>
    </>
  );
}
