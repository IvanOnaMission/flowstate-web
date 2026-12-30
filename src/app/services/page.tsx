import FlowFramework from "@/components/FlowFramework";
import SoftwareExplanation from "@/components/SoftwareExplanation";
import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import JordanDifferentiator from "@/components/JordanDifferentiator";

export const metadata: Metadata = {
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/", images: ["/assets/hero/workshop-hook.jpg"] },
  title: "Services",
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
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State builds and configures AI around your team’s processes, business knowledge and existing tools. That helps reduce repetitive work, bring information together and keep work moving between people and systems."}</p>
          <div className="mt-10"><FlowFramework detailed /></div>
          <p className="mt-2"><Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/contact/">Leave your details instead →</Link></p>
          <h2 id="business-essentials" className="h-sec mt-12 text-ink">Where Business Essentials fits</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">Business Essentials is the foundation. The initial setup takes 2 to 3 days and uses accounts in your name. Together we check which tools can connect, agree access and organise your business rules. The price depends on business size and scope. Each custom workflow has its own timeline.</p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">For a quote, your estimator checks the draft against your price list. Missing information goes back to a person. Agree on a way to pause the workflow and use your usual process if something goes wrong.</p>
          <SoftwareExplanation />
          <JordanDifferentiator embedded />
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
          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{"Handover or ongoing support"}</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Choose a one-off build and handover or agree on ongoing support. At review, compare time spent, corrections and team use. Decide what to keep, change or stop. A retainer is optional."}</p>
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
