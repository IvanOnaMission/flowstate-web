import SoftwareExplanation from "@/components/SoftwareExplanation";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import JordanDifferentiator from "@/components/JordanDifferentiator";

export const metadata: Metadata = {
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/", images: ["/assets/hero/workshop-hook.jpg"] },
  title: "How getting started with Flow State works",
  description: "Business Essentials, the starting build, is NZ$6,000 with a 50% deposit. A retainer after that is optional. Then a free call and a plan if it's a fit.",
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">{"How it works"}</p>
          <h1 className="h-hero max-w-[24ch] text-ink">{"Start with the work that's getting held up."}</h1>
          <p id="business-essentials" className="mt-5 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{"Business Essentials, the starting build, is NZ$6,000 with a 50% deposit. A retainer after that is optional."}</p>
          <JordanDifferentiator embedded />
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State builds and configures AI around your team’s processes, business knowledge and existing tools. That helps reduce repetitive work, bring information together and keep work moving between people and systems."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State starts by finding where AI could make the biggest difference, whether you work in industrial, commercial or residential electrical. It works out what your business needs most and what comes first, then picks the AI that suits it."}</p>
          <SoftwareExplanation />
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"1. Book a call"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Fill in a short form and pick a time for a call with Flow State."}</p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"2. A 30-minute discovery call"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You and Ivan from Flow State talk about your business, how you quote and the software you use, and work out where the time's going and whether it's a fit."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"3. Your implementation plan"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"If it's a fit, Flow State builds a custom implementation plan from there, and you agree the scope and rate before any build starts. Stage one is the foundation, which takes 2 to 3 days: Flow State sets up the accounts in your name, connects your job software and Xero, and builds the AI brain of your prices, rules and processes. Then Flow State builds helpers on top one at a time, each tested on real past jobs before it goes live."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"4. Your ongoing AI partner"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"The ongoing AI partnership has its scope and rate agreed before any build starts. I work with you on the priorities in your plan, with implementation and support agreed for your business."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Implementation can include building and testing workflows around your existing tools, making sure you understand how it all fits together, and improving them within the agreed scope."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"For a quoting workflow, AI helps prepare the drafts. You check the scope, quantities and prices, and approve the final quote before it is sent."}</p>
          <p className="mt-6"><a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">{"See how getting started works →"}</a></p>
          <p className="mt-6"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-quoting-for-electricians/">{"Explore the quoting workflow →"}</Link></p>
          <p className="mt-3"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/built-in-ai-vs-connected-ai/">{"Built-in AI vs connected external AI →"}</Link></p>
          <p className="mt-3"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-use-cases-for-trades/">{"AI use cases for trades →"}</Link></p>
          <p className="mt-3"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-consultant-for-trades-nz/">{"AI consultant for NZ trades →"}</Link></p>
          <p className="mt-3"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-tradies-nz/">{"AI for tradies →"}</Link></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"5. Ongoing support"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You and Flow State agree what support is included in the AI partnership, review how the work is going and decide together what to tackle next from your plan."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"What you'll need to bring"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Have a few recent examples ready. Once the build starts, Flow State needs things like your price list, some past quotes and invoices, and access to your job software and Xero, which you log into yourself. You don't need to be technical. If you can send a text, you can use it."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Not ready for a call? Join the free live session"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State runs a free live session every week. It's one hour going through use cases, demos and how to get started, with Q&A at the end."}</p>
          <p className="mt-6"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/live/">{"Save your spot in the live session →"}</Link></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Tell me where work is getting stuck."}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Book a free discovery call with Flow State. It's 30 minutes of your time to start."}</p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{"Free · about 30 minutes · no pitch deck"}</p>
        </article>
      </main>
    </>
  );
}
