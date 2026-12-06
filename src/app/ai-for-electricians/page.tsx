import Image from "next/image";
import SoftwareExplanation from "@/components/SoftwareExplanation";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import JordanDifferentiator from "@/components/JordanDifferentiator";

export const metadata: Metadata = {
  alternates: { canonical: "/ai-for-electricians/" },
  openGraph: { url: "/ai-for-electricians/", images: ["/assets/hero/workshop-hook.jpg"] },
  title: "AI Automation for NZ Electricians",
  description: "AI automation and admin helpers for NZ electricians. Flow State finds where it helps most, then scopes a first workflow around the tools you already use.",
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">{"AI for electrical businesses"}</p>
          <h1 className="h-hero max-w-[24ch] text-ink">{"When the work comes back to you, start there."}</h1>
          <p className="mt-5 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{"Flow State automates admin for New Zealand electricians. It's based in Auckland, Ivan builds the systems himself after working as an electrical apprentice, and Jordan, who looks after strategy at Flow State, runs his own electrical business fully automated through Simpro."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State builds and configures AI around your team’s processes, business knowledge and existing tools. That helps reduce repetitive work, bring information together and keep work moving between people and systems."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State starts by finding where AI could make the biggest difference, whether you work in industrial, commercial or residential electrical."}</p>
          <JordanDifferentiator embedded />
          <SoftwareExplanation />
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{"Free · about 30 minutes · no pitch deck"}</p>
          {/* Client examples and "over 10 hours a week": D53 (Ivan, 2026-11-30). Names only on pages, never in docs. */}
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Electrical businesses Flow State has helped"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute"><Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/terry-admin-hours/">Terry</Link>{" runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State helped "}<Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/dry-electrical/">Dry Electrical</Link>{" automate its specialised job management. That reduces manual admin and gives a full overview of which jobs are in progress and what the next stages are."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute"><Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/leck-electricals/">Leck Electricals</Link>{" is set up with Flow State's AI foundation, and its owner now uses AI every day, most of all for quoting."}</p>
          <p className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/case-studies/35-hours-a-week-back/">Over 35 hours a week back →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/case-studies/">All case studies →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-tradies-nz/">AI for tradies →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-consultant-for-trades-nz/">AI consultant for NZ trades →</Link>
          </p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Start with a free 30-minute call"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You and Flow State work out where the time's going and where AI could make a useful difference in your business."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"If it's a fit, Flow State builds a custom implementation plan, and you agree the scope and rate before any build starts. Flow State builds the foundation in 2 to 3 days, then adds helpers one at a time, with an ongoing AI partnership covering implementation and support."}</p>
          <p className="mt-6"><a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">{"See how getting started works →"}</a></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"A first application: job notes to a draft quote"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State is developing a quoting workflow that starts with job information, quantities and prices supplied by the owner. It checks for missing details and prepares a draft in the job-management system for review, subject to the software access and connections available."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You check the scope, quantities, prices and wording before sending. Independent calculation of quantities and prices is outside this initial workflow."}</p>
          <p className="mt-6"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-quoting-for-electricians/">{"See the proposed quoting workflow →"}</Link></p>
          <p className="mt-3"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/guides/ai-quoting-for-electricians/">{"Guide: AI quoting for electricians, and what you still check →"}</Link></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Build around how your business works"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State needs to understand your pricing, processes and customer communication before a workflow can use them well. The planned implementation combines that foundation with a first agreed AI skill or automation."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"The software connections and delivery scope are checked and agreed for your business. A tool name on its own doesn't establish whether a particular workflow is possible."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Work directly with Ivan"}</h2>
          <div className="mt-6 grid items-start gap-7 sm:grid-cols-[11rem_1fr]">
            <Image src="/assets/team/ivan.jpg" alt="Ivan Barnett, founder of Flow State" width={900} height={1200} sizes="(max-width: 639px) 240px, 176px" className="h-auto w-full max-w-[15rem] rounded-xl" />
            <div>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State is based in Auckland. Ivan builds the systems himself and brings a background in trades, most recently as an electrical apprentice."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"The work starts with the owner and can expand to the team as the implementation develops."}</p>
          <p className="mt-6"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/about/">{"About Ivan and Flow State →"}</Link></p>
            </div>
          </div>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Bring a recent example."}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"A quote that took too long. An enquiry that slipped through. Something you keep having to chase yourself. Ivan at Flow State will use it to work out where to start."}</p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
        </article>
      </main>
    </>
  );
}
