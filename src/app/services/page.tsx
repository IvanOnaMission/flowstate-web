import SoftwareExplanation from "@/components/SoftwareExplanation";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import JordanDifferentiator from "@/components/JordanDifferentiator";

export const metadata: Metadata = {
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/", images: ["/assets/hero/workshop-hook.jpg"] },
  title: "AI automation services for NZ trades",
  description: "Flow State services for NZ trade businesses. Business Essentials is priced by business size and scope. One-off automations are available, retainer optional.",
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">{"How it works"}</p>
          <h1 className="h-hero max-w-[18ch] text-ink">{"Flow State services"}</h1>
          <p id="business-essentials" className="mt-5 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">{"Business Essentials, the starting build, is priced by the size of the business and the scope, from what the problem is costing you. A retainer after that is optional. One-off automations are available, with the scope and rate agreed before that work starts."}</p>
          <JordanDifferentiator embedded />
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State builds and configures AI around your team’s processes, business knowledge and existing tools. That helps reduce repetitive work, bring information together and keep work moving between people and systems."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State starts by finding where AI could make the biggest difference, whether you work in industrial, commercial or residential electrical. It works out what your business needs most and what comes first, then picks the AI that suits it."}</p>
          <SoftwareExplanation />
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"1. Book a call"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Fill in a short form and pick a time for a call with Flow State."}</p>
          <div className="mt-7"><CallButton tone="atlantic" /></div>
          <p className="mt-2"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/contact/">Rather not book a time? Leave your details{"\u00a0"}→</Link></p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"2. A 30-minute discovery call"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You and Ivan from Flow State talk about your business, how you quote and the software you use, and work out where the time's going and whether it's a fit."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"3. Your implementation plan"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"If it's a fit, Flow State builds a custom implementation plan from there, and you agree the scope and rate before any build starts. Stage one is the foundation, which takes 2 to 3 days: Flow State sets up the accounts in your name, connects your job software and Xero, and builds the AI brain of your prices, rules and processes. Then Flow State builds helpers on top one at a time, each tested on real past jobs before it goes live."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"4. Your ongoing AI partner"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"The ongoing AI partnership has its scope and rate agreed before any build starts. I work with you on the priorities in your plan, with implementation and support agreed for your business."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Implementation can include building and testing workflows around your existing tools, making sure you understand how it all fits together, and improving them within the agreed scope."}</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"For a quoting workflow, AI helps prepare the drafts. You check the scope, quantities and prices, and approve the final quote before it is sent."}</p>
          <p className="mt-6"><a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/workflow-diagnostic/">{"See how getting started works →"}</a></p>
          <p className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            <a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-makeover/">The 2-Day AI Makeover →</a>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-automation-cost/">AI automation cost →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-trades-businesses/">AI for trades →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-by-business-size/">AI by business size →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-for-electricians/">AI for tradies in NZ →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/fergus-automation/">Fergus →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/simpro-automation/">Simpro →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/blog/servicem8-ai-whats-still-manual/">ServiceM8 AI →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/blog/tradify-ai-whats-still-manual/">Tradify AI →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-quoting-for-electricians/">Quoting →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/ai-use-cases-for-trades/">Use cases →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/guides/ai-industrial-electrical-business/">AI for industrial electrical →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/business-value-calculator/">What is your business worth without you? →</Link>
          </p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"5. Ongoing support"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"You and Flow State agree what support is included in the AI partnership, review how the work is going and decide together what to tackle next from your plan."}</p>
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"What you'll need to bring"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Have a few recent examples ready. Once the build starts, Flow State needs things like your price list, some past quotes and invoices, and access to your job software and Xero, which you log into yourself. You don't need to be technical. If you can send a text, you can use it."}</p>
          <p className="mt-2"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/privacy/">How Flow State handles your data →</Link></p>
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
