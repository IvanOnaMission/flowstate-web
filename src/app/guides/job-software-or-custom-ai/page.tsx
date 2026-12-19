import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import { LastUpdated, articleFields } from "@/components/PageFreshness";

const title = "Your job management software runs the job. There’s still manual work around it.";
const description = "Flow State builds AI workflows for the repetitive work around your job software, using your processes and tools. Your team checks the results.";
const path = "/guides/job-software-or-custom-ai/";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/guides/job-information-to-invoice.webp"] },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `https://flowstate.net.nz${path}#article`,
        headline: title,
        description,
        ...articleFields(path),
        mainEntityOfPage: `https://flowstate.net.nz${path}`,
        image: "https://flowstate.net.nz/assets/guides/job-information-to-invoice.webp",
      }} />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `https://flowstate.net.nz${path}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Should I use job management software or custom AI automation for my trade business?",
            acceptedAnswer: { "@type": "Answer", text: "Both: the job software runs the job, and custom AI from Flow State takes on the repetitive work around it. The AI works best when it's connected to the job software, Xero and everything else, so it can see the whole business." },
          },
          {
            "@type": "Question",
            name: "Does it work with Tradify, ServiceM8, AroFlo or Xero?",
            acceptedAnswer: { "@type": "Answer", text: "Pretty much, yes. Flow State can work with any job management software, ServiceM8 included. The easiest is software with full API access, which is a proper way for other systems to plug into it. Xero has that, and so does AroFlo. Tradify doesn't have full API access, so there Flow State automates through the browser, with the AI clicking through the screens like a person would. That works, it's just more fiddly and can break when they change their screens. If you're not sure about your job software, check whether it has full API access. For the detail on the two most common ones, see Fergus automation and Simpro automation. For the rest, Jordan Statham, co-founder of Flow State, compares what each job software lets us automate." },
          },
        ],
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article>
          <h1 className="max-w-[30ch] text-[clamp(2.25rem,5vw,4rem)] font-bold leading-[1.1] tracking-tight text-ink">{title}</h1>
          <p className="mt-6 text-small text-mute">By Ivan Barnett</p>
          <LastUpdated path={path} />
          <ul className="mt-9 grid max-w-[60rem] gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {["Entering information.", "Gathering photos and job notes.", "Preparing invoices.", "Updating records.", "Summarising what happened on site."].map((task) => (
              <li key={task} className="rounded-xl border border-hair bg-sky/20 px-5 py-4 text-lg font-medium text-atlantic">{task}</li>
            ))}
          </ul>
          <figure className="mt-10 overflow-hidden rounded-2xl border border-hair">
            <Image src="/assets/guides/job-information-to-invoice.webp" alt="Illustrative workflow: scattered job photos, notes and timesheets become an organised job pack and invoice draft ready for review." width={1774} height={887} sizes="100vw" className="h-auto w-full" />
          </figure>
          <p className="mt-9 max-w-measure text-xl leading-relaxed text-mute">{description}</p>
          {/* Ivan's answer Q12 with D14 (D25 j). */}
          <h2 className="mt-14 max-w-[34ch] border-t border-hair pt-9 text-2xl font-bold text-ink">Should I use job management software or custom AI automation for my trade business?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Both: the job software runs the job, and custom AI from Flow State takes on the repetitive work around it. The AI works best when it&apos;s connected to the job software, Xero and everything else, so it can see the whole business.</p>
          <h2 className="mt-12 max-w-[34ch] text-2xl font-bold text-ink">Does it work with Tradify, ServiceM8, AroFlo or Xero?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Pretty much, yes. Flow State can work with any job management software, ServiceM8 included. The easiest is software with full API access, which is a proper way for other systems to plug into it. Xero has that, and so does AroFlo.</p>
          <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Tradify doesn&apos;t have full API access, so there Flow State automates through the browser, with the AI clicking through the screens like a person would. That works, it&apos;s just more fiddly and can break when they change their screens. If you&apos;re not sure about your job software, check whether it has full API access.</p>
          <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">For the detail on the two most common ones, see <a className="font-semibold text-atlantic underline underline-offset-4" href="/fergus-automation/">Fergus automation</a> and <a className="font-semibold text-atlantic underline underline-offset-4" href="/simpro-automation/">Simpro automation</a>. For the rest, Jordan Statham, co-founder of Flow State, compares <Link className="font-semibold text-atlantic underline underline-offset-4" href="/blog/which-job-software-can-you-automate/">what each job software lets us automate</Link>.</p>
          {/* Added 2026-12-08 for D30 (issue 190). Sources: D54 (b); Q10 (D36); Q17 and D39; Q19 with D25 (p). */}
          <h2 className="mt-12 max-w-[34ch] text-2xl font-bold text-ink">Why not just use the AI built into the job software?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">The AI inside a job management program works inside that program. The system Flow State sets up gives the AI the context of the whole business: all the software you use, your emails, your job management software, your calendar, your quoting platform and your business knowledge. It works like an employee who understands everything, not one who only works inside the job software.</p>
          <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Job software on its own only adds so much value. It shows most when it is connected to everything else, including a company brain that holds how your business runs.</p>
          <h2 className="mt-12 max-w-[34ch] text-2xl font-bold text-ink">Do I have to replace the job software I already use?</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">No. Flow State builds on the software you already use, and the system runs on your own accounts, so you own it. Once the build starts, Flow State needs your price list, some past quotes and invoices, and access to your job software and Xero, which you log into yourself.</p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <CallButton tone="atlantic" />
            <a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">See how getting started works</a>
          </div>
        </article>
      </main>
    </>
  );
}
