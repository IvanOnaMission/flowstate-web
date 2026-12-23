import SoftwareExplanation from "@/components/SoftwareExplanation";
import imageLoader, { srcSet } from "@/lib/image-loader";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import Reveal from "@/components/Reveal";
import Rail from "@/components/Rail";
import JordanDifferentiator from "@/components/JordanDifferentiator";
import StructuredData from "@/components/StructuredData";
import { callPromise, keyFacts, rungs, site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  title: { absolute: "Flow State | AI consultant for NZ electricians and trades" },
  description: "Flow State builds AI automation for NZ electricians and other trades, around the tools you already use. A free 30-minute call, with no pitch deck.",
};

/**
 * The home page has one job: book the discovery call. Everything here either
 * earns that click or gets cut.
 */
export default function Home() {
  return (
    <>
      {/* Site name for search results: Google reads WebSite name and alternateName
          from the home page only. Same spellings as the Organization schema (D43). */}
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: site.alternateName,
        url: `${site.url}/`,
        publisher: { "@id": `${site.url}/#organization` },
        inLanguage: "en-NZ",
      }} />
      {/* ── The hero ──────────────────────────────────────────────────
          Full bleed, full viewport height. Desktop keeps the existing
          left-to-right scrim. Below 768px the portrait crop sits in a
          faded band under the type. */}
      <main>
      <section className="home-hero relative isolate bg-night on-dark">
        <picture>
          <source
            media="(max-width: 767px)"
            srcSet={srcSet("/assets/real/hero-mobile_01_portrait.jpg")}
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet={imageLoader({ src: "/assets/real/hero-home_01_16x10.jpg", width: 1600 })}
          />
          <img
            src="/assets/real/hero-home_01_16x10.jpg"
            alt="Ivan Barnett seated at a desk in a hi-vis top, with a client standing beside him"
            fetchPriority="high"
            decoding="async"
            className="home-hero-photo"
          />
        </picture>
        {/* Carries the headline on desktop. Must reach ~58% before fading
            or a full line of type drifts onto the bright side of the photo. */}
        <div className="absolute inset-0 hidden md:block md:bg-[linear-gradient(96deg,rgba(3,16,26,.97)_0%,rgba(3,16,26,.92)_36%,rgba(3,16,26,.66)_58%,rgba(3,16,26,.2)_80%,rgba(3,16,26,.03)_94%)]" />
        {/* On a phone the text is full width, so the scrim is a vertical
            wash and the photo shows through underneath it. */}
        <div className="home-hero-scrim absolute inset-0 md:hidden" />
        <div className="absolute inset-x-0 top-0 h-[150px] bg-[linear-gradient(rgba(3,16,26,.72),transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-[120px] bg-[linear-gradient(transparent,rgba(3,16,26,.85))]" />

        {/* Fill the visible screen, allowing the content to grow on smaller
            devices or when the visitor increases their text size. */}
        <div className="home-hero-copy relative z-10 flex min-h-dvh flex-col">
          <SiteNav ground="dark" />

          <div
            id="main"
            className="flex flex-1 items-center py-[clamp(3.5rem,7vw,6rem)]"
          >
            <div className="shell w-full">
              {/* Staged entrance (D64, P6): CSS only, first visit only. Never a
                  Reveal here: the H1 is the LCP element, so it is painted from
                  the first frame (opacity starts at 0.01), starts moving at
                  80ms and settles by ~500ms. Calm and still tiers, and reduced motion, show it as is. */}
              <div className="hero-stage flex max-w-[70rem] flex-col gap-6">
                <div className="hero-in" style={{ "--i": 1 } as React.CSSProperties}>
                  <h1 className="home-hero-title max-w-[21ch] text-white">
                    <span className="mb-6 block text-base font-semibold tracking-normal text-sky/90">AI for NZ electricians</span>
                    <span className="block">Less admin.</span>
                    <span className="block text-sky">More time to run your business.</span>
                  </h1>
                </div>
                {/* Plan 4.1 / rule 3: the first sentence says who Flow State is and who it's for,
                    with the name in it. The H1 above stays as it is (rule 5). Trades: D05. */}
                <div className="hero-in" style={{ "--i": 2 } as React.CSSProperties}>
                  <p className="max-w-[46ch] text-[clamp(1.0625rem,1.6vw,1.25rem)] leading-relaxed text-white/90">Flow State builds AI automation for New Zealand trade businesses, mainly electricians.</p>
                </div>
                <div className="hero-in hero-in--cta" style={{ "--i": 3 } as React.CSSProperties}>
                  <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
                    <CallButton tone="sky" className="!px-6 !py-4">Book a free call</CallButton>
                    <Link href="/services/" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white">See how it works →</Link>
                  </div>
                  <p className="mt-4 max-w-[52ch] text-small text-white/75">Free introductory call · about 30 minutes · then a plan if it&apos;s a fit</p>
                </div>
              </div>
            </div>
          </div>

          {/* Tells a visitor on a full-height hero that the page continues.
              Decorative, so it's hidden from screen readers, and it stops
              animating under reduced-motion via the global rule. */}
          <a
            href="#how-it-fits"
            aria-hidden="true"
            tabIndex={-1}
            className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 md:block"
          >
            <span className="block h-9 w-px animate-[cue_2.6s_ease-in-out_infinite] bg-[linear-gradient(rgba(196,248,255,0),rgba(196,248,255,.85))]" />
          </a>
        </div>
      </section>

      <section className="border-b border-hair">
        <div className="shell py-8">
          <p className="eyebrow mb-4 text-atlantic">Results</p>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["/case-studies/35-hours-a-week-back/", "35 hours a week back (Jordan's own business)"],
              ["/case-studies/terry-admin-hours/", "10 hours a week back"],
              ["/case-studies/dry-electrical/", "Jobs in progress, in one view"],
              ["/case-studies/leck-electricals/", "AI in daily use, mostly quoting"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link className="flex min-h-11 items-center rounded-2xl border border-hair bg-white px-4 py-3 text-[1rem] font-semibold leading-snug text-ink underline decoration-atlantic/30 underline-offset-4 hover:decoration-atlantic" href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <JordanDifferentiator />

      <section id="how-it-fits" className="shell scroll-mt-8 py-[clamp(3.25rem,7vw,5.75rem)]">
        <Reveal>
          <SoftwareExplanation layout="photo" />
          <div className="mt-5 flex flex-wrap gap-x-6 text-base font-semibold text-atlantic [&>a]:inline-flex [&>a]:min-h-11 [&>a]:items-center">
            <Link href="/ai-for-electricians/">AI for electrical businesses →</Link>
            <Link href="/questions/">Questions tradies ask about AI →</Link>
            <Link href="/ai-automation-cost/">What AI automation costs →</Link>
            <Link href="/simpro-automation/">Simpro automation →</Link>
            <Link href="/fergus-automation/">Fergus automation →</Link>
            <a href="/workflow-diagnostic/">See how getting started works →</a>
          </div>
        </Reveal>
      </section>

      {/* ── The ladder ────────────────────────────────────────────────
          Cards, not heroes. The hero is the emotional hit; this explains.
          One statue across three frames — see spec §4.5 before regenerating
          any of these images. */}
      <section id="ladder" className="v4-ladder scroll-mt-8 on-dark">
        <div className="shell py-[clamp(3.75rem,8vw,6.5rem)]">
        <Reveal>
          <p className="eyebrow mb-4 text-gold">The ladder</p>
          <h2 className="h-sec max-w-[22ch] text-white">
            Flow State&apos;s AI climbs the same ladder everyone in your business climbed.
          </h2>
        </Reveal>

        {/* Below 768px a rubber band rail (P4); at 768px and up the same grid.
            The cards are this section's one wipe (P5), cascading 140ms apart;
            the heading above keeps the fade so only one wipe runs at a time.
            Hovering a card dims the others' text (P6, .ladder-stage). */}
        <Rail as="ol" className="ladder-stage mt-[clamp(1.875rem,4vw,2.875rem)] grid gap-[clamp(1rem,2vw,1.625rem)] md:grid-cols-3">
          {rungs.map((r, i) => (
            <li key={r.n}>
              <Reveal as="article" variant="wipe" delay={i * 140} className="flex h-full flex-col rounded-2xl border border-white/15 border-t-[3px] border-t-gold bg-[rgba(6,40,61,.84)] p-[clamp(1.5rem,2.4vw,2rem)] shadow-[0_24px_50px_-30px_rgba(0,0,0,.6)] backdrop-blur-[14px]">
                <div className="flex flex-1 flex-col gap-2.5">
                  <div className="flex items-baseline gap-3">
                    <span className="text-[2.2rem] font-extrabold leading-none tracking-[-0.04em] text-gold">
                      {r.n}
                    </span>
                    <span className="eyebrow text-gold">{r.rung}</span>
                  </div>
                  <h3 className="text-[1.18rem] font-[750] leading-tight tracking-[-0.02em] text-white">
                    {r.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[rgba(226,238,246,.86)]">
                    {r.body}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </Rail>

        {/* Expansion follows demonstrated value, not an automatic progression. */}
        <Reveal delay={120}>
          <p className="mt-[clamp(1.5rem,3vw,2.25rem)] max-w-[60ch] border-l-2 border-gold/70 pl-4 text-base text-[rgba(226,238,246,.86)]">
            Start with one useful workflow. Expand as it proves its value.
          </p>
        </Reveal>
        </div>
      </section>

      <section id="roadmap" className="scroll-mt-8 border-y border-hair bg-white">
        <div className="shell py-[clamp(3.25rem,7vw,5.75rem)]">
          <Reveal variant="wipe">
          <section aria-labelledby="plan-heading" className="grid gap-6 rounded-2xl border border-atlantic/15 border-l-4 border-l-atlantic bg-[#EBFDFF] p-[clamp(1.5rem,4vw,3rem)] md:grid-cols-[1fr_1.2fr] md:gap-12">
            <h2 id="plan-heading" className="h-sec max-w-[18ch] text-atlantic">A clear plan. An AI partner to help you act on it.</h2>
            <div>
              <p className="max-w-[60ch] text-[1.0625rem] leading-relaxed text-mute">
                After a free 30-minute call, Flow State builds a custom implementation plan if it&apos;s a fit. The foundation takes 2 to 3 days, then Flow State adds helpers one at a time. The ongoing AI partnership brings agreed implementation and support.
              </p>
              <a href="/workflow-diagnostic/" className="mt-6 inline-flex min-h-11 items-center gap-3 font-semibold text-atlantic underline decoration-atlantic/30 underline-offset-4 transition-colors hover:decoration-atlantic">See how getting started works →</a>
            </div>
          </section>
          </Reveal>
        </div>
      </section>

      {/* ── The part everyone skips ──────────────────────────────────── */}
      <section className="v4-split v4-split--08">
        <figure className="v4-split__media">
          <img
            src="/assets/real/v4-context_ai-brain.jpg"
            srcSet={srcSet("/assets/real/v4-context_ai-brain.jpg")}
            sizes="(max-width: 767px) 100vw, 50vw"
            alt="Ivan mapping out how a business runs on a whiteboard"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <div className="shell">
          <Reveal variant="wipe">
            <p className="eyebrow mb-4 text-atlantic">The part everyone skips</p>
            <h2 className="h-sec max-w-[20ch] text-ink">
              AI needs to know how your business works.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="mt-8 max-w-[58ch] space-y-4 text-[1.0625rem] leading-relaxed text-[#3d5566]">
              <p>
                A useful workflow needs your business information and clear
                instructions: how a job moves through your team, where the
                details live and what a good result looks like.
              </p>
              <p>
                That&apos;s where the foundation starts. Flow State builds the AI brain from
                how you run things, works out what AI needs and decides which tasks are worth
                tackling. Your team keeps control of pricing, technical
                decisions and final approval.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Who you'd be working with ────────────────────────────────
          The video slot degrades to written text so going live is not
          blocked on filming. Swap the panel for the embed when it exists. */}
      <section className="shell py-[clamp(3.25rem,7vw,5.75rem)]">
        <Reveal>
          <p className="eyebrow mb-4 text-mute">Who you&apos;d be working with</p>
        </Reveal>
        <div className="grid items-start gap-10 md:grid-cols-[16rem_1fr] md:gap-14">
          <Reveal>
            <div className="relative aspect-4/5 overflow-hidden bg-atlantic">
              <Image
                src="/assets/team/ivan.jpg"
                alt="Ivan Barnett, co-founder of Flow State"
                fill
                sizes="(max-width: 768px) 100vw, 16rem"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={90}>
            <div className="max-w-[54ch] space-y-4 text-[1.0625rem] leading-relaxed text-mute">
              <p className="text-ink">
                I&apos;m Ivan, co-founder of Flow State. I build the systems myself.
              </p>
              <p>
                I grew up around technology and computers, so this stuff is
                second nature, not something I crammed for a course last
                year. I also like getting outside, exploring, and playing
                sport. I&apos;m not a full tech nerd.
              </p>
              <p>
                I started a business because I wanted what I get out of it to
                match the work I put in. I&apos;m in it for the challenge.
              </p>
              <p>
                If I don&apos;t think this will move the needle for you,
                I&apos;ll say so on the call rather than sell you a project.
              </p>
              <blockquote className="mt-6 border-l-2 border-atlantic-500 pl-6 text-[clamp(1.15rem,2.1vw,1.45rem)] font-[750] leading-snug tracking-[-0.02em] text-ink">
                The goal isn&apos;t to add AI to your business. It&apos;s to
                stop your business waiting on you.
              </blockquote>
              <p className="!mt-6">
                <Link
                  href="/about/"
                  className="inline-flex min-h-11 items-center text-[1rem] font-semibold text-ink underline decoration-hair underline-offset-4 transition-colors duration-200 hover:decoration-atlantic"
                >
                  More about who you&apos;d be working with
                </Link>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Key facts ────────────────────────────────────────────
          Same lines as /about/, from one constant (D83). */}
      <section className="shell pb-[clamp(3.25rem,7vw,5.75rem)]" aria-labelledby="facts-heading">
        <div className="border-t border-hair pt-[clamp(1.75rem,3vw,2.5rem)]">
          <h2 id="facts-heading" className="h-sec text-ink">Flow State at a glance</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {keyFacts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm font-bold text-ink">{label}</dt>
                <dd className="mt-1 text-[1.0625rem] leading-relaxed text-mute">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── What happens on the call ───────────────────────────── */}
      <section className="v4-gold">
        <div className="shell">
          <Reveal variant="wipe">
            <p className="eyebrow mb-4 text-ink">
              What happens on the call
            </p>
            <h2 className="h-sec max-w-[20ch] text-ink">
              A few questions about your business.
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <div className="mt-7 max-w-[58ch] space-y-4 text-[1.0625rem] leading-relaxed text-[rgba(6,40,61,.82)]">
              <p>
                {"You and Ivan from Flow State will talk about how your business runs, the software you use and where work gets held up. Bring one recent example: a quote that took too long to prepare, or an enquiry that went quiet."}
              </p>
              <p>
                {"The introductory call is free and takes about 30 minutes. If it's a fit, Flow State builds a custom implementation plan from there. Scope and rate are agreed before any build starts."}
              </p>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <CallButton tone="atlantic" />
              <span className="text-small text-[rgba(6,40,61,.75)]">{callPromise}</span>
            </div>
            <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[1rem] font-semibold">
              <Link className="inline-flex min-h-11 items-center underline decoration-hair underline-offset-4 hover:decoration-atlantic" href="/ai-for-trades-businesses/">AI for trades</Link>
              <Link className="inline-flex min-h-11 items-center underline decoration-hair underline-offset-4 hover:decoration-atlantic" href="/ai-by-business-size/">AI by business size</Link>
              <Link className="inline-flex min-h-11 items-center underline decoration-hair underline-offset-4 hover:decoration-atlantic" href="/ai-for-electricians/">AI for tradies in NZ</Link>
              <Link className="inline-flex min-h-11 items-center underline decoration-hair underline-offset-4 hover:decoration-atlantic" href="/blog/fergus-ai-whats-still-manual/">Fergus AI</Link>
            </p>
          </Reveal>
          <figure className="v4-gold__card">
            <img
              src="/assets/real/v4-cta_04.jpg"
              srcSet={srcSet("/assets/real/v4-cta_04.jpg")}
              sizes="(max-width: 767px) 18rem, 24rem"
              alt="Ivan talking through a business with its owner"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
      </main>
    </>
  );
}
