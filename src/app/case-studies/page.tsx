import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";

const path = "/case-studies/";
const title = "Case studies";
const description = "What Flow State has already done for electrical businesses, plus Conduction Company, Jordan Statham's own business and the proving ground.";

const studies = [
  {
    href: "/case-studies/conduction-company/",
    title: "Conduction Company: almost 700 Google reviews",
    body: "Jordan Statham's own electrical business, not a client. About 5 years of automation, on Simpro.",
  },
  {
    href: "/case-studies/terry-admin-hours/",
    title: "Over 10 hours a week back for a one-man electrical business",
    body: "Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin.",
  },
  {
    href: "/case-studies/dry-electrical/",
    title: "Dry Electrical: a full overview of jobs in progress",
    body: "Flow State helped Dry Electrical automate its specialised job management.",
  },
  {
    href: "/case-studies/leck-electricals/",
    title: "Leck Electricals uses AI every day, most of all for quoting",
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
          <h1 className="h-hero max-w-[16ch] text-ink">Case studies</h1>
          <p className="mt-6 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Three client businesses, and Conduction Company, which is Jordan&apos;s own. The difference matters, so it is labelled on the page.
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
          <p className="mt-8">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/jordan-statham/">About Jordan Statham →</Link>
          </p>
        </article>
      </main>
    </>
  );
}
