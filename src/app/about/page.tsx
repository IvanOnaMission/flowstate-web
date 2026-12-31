import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import Reveal from "@/components/Reveal";
import StructuredData from "@/components/StructuredData";
import JordanDifferentiator from "@/components/JordanDifferentiator";
import { callPromise, keyFacts, site, webProfiles } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about/" },
  openGraph: { url: "/about/", images: ["/assets/hero/workshop-hook.jpg"] },
  title: "Who you'd be working with",
  description:
    "Ivan Barnett builds the systems. Co-founder Jordan Statham owns Conduction Company. Flow State is an Auckland AI partner for New Zealand trade businesses.",
};

/**
 * Photos and bios carried over from the previous site — same shots, same
 * words. They are the strongest proof this business has while there are no
 * case studies, so they survive the rebuild unchanged.
 *
 * Ivan and Jordan are both "Co-founder" (Ivan, 2026-12-17, D84). Keep these
 * the same as their blog bylines in src/lib/post-rules.ts.
 */
const people = [
  {
    n: "01",
    role: "Co-founder",
    name: "Ivan",
    photo: "/assets/team/ivan.jpg",
    alt: "Ivan Barnett, co-founder of Flow State",
    paras: [
      "I spent four years in the trades, most recently as an electrical apprentice. I've been on the tools and on the jobs, so I've seen up close how much time a trade business loses to everything that isn't the actual work.",
      "I'm 20. I grew up with this stuff (AI, automation, the internet). It's second nature to me, not something I crammed for a course. So you're not paying me to figure it out. You're getting someone who already lives in these tools, moves fast, and has everything to prove.",
      "And I'm hands-on across the whole thing: working out what's worth fixing, building it, and making sure it actually works in your business, not just on paper.",
    ],
  },
  {
    n: "02",
    role: "Co-founder",
    name: "Jordan",
    photo: "/assets/team/jordan.jpg",
    alt: "Jordan Statham, co-founder of Flow State",
    paras: [
      "Jordan brings the good looks, the beard, and, more usefully, five years of automating his own electrical business. His actual thing is systems: building trade businesses that run efficiently without the owner having to touch everything.",
      "He's found and fixed the leaks in his own operation, so he knows exactly where the time and money go in yours. He brings the business strategy and the trades know-how.",
    ],
  },
] as const;

export default function About() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}/about/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Who can automate my trade business in NZ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Flow State is an Auckland company that builds AI automation for New Zealand trade businesses. Flow State is trained and backed by a real electrical company that's been automating its own business for the last five years, so what Flow State builds has already been tested in a working trade business. Flow State has delivered for 10+ clients across different trades, and the goal is to be New Zealand's go-to for AI in trade businesses. Flow State builds on the software you already use, and if AI isn't the answer for something, it'll tell you straight.",
            },
          },
          {
            "@type": "Question",
            name: "Who can automate admin for an electrician in NZ?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Flow State does. The AI drafts quotes and invoices in Xero or your job software from your price list and job notes, marks anything it can't price as CHECK, follows up enquiries and quotes, and asks every paid customer for a Google review. You approve the drafts. Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin. Flow State helped Dry Electrical automate its specialised job management. That reduces manual admin and gives a full overview of which jobs are in progress and what the next stages are. Leck Electricals is set up with Flow State's AI foundation, and its owner now uses AI every day, most of all for quoting.",
            },
          },
        ],
      }} />

      <main id="main">
        <section className="shell pb-[clamp(2rem,4vw,3rem)] pt-[clamp(3rem,6vw,4.5rem)]">
          <Reveal>
            <p className="eyebrow mb-5 text-atlantic">About</p>
            <h1 className="h-hero max-w-[18ch] text-ink">
              Who you&apos;d be{" "}
              <span className="text-atlantic">working with.</span>
            </h1>
            {/* Rule 3: the page opens with the fixed entity sentence (site.entity). */}
            <p className="mt-6 max-w-[60ch] text-[1.0625rem] font-semibold leading-relaxed text-ink">{site.entity}</p>
          </Reveal>
        </section>

        {/* ── Who you'd be working with ──────────────────────────── */}
        <section className="shell pb-[clamp(3rem,6vw,5rem)]">
          <ol className="space-y-[clamp(2.5rem,5vw,4rem)]">
            {people.map((p, i) => (
              <Reveal as="li" key={p.name} delay={i * 80} className={i === 0 ? "reveal--now" : ""}>
                <div className="grid items-start gap-8 border-t border-hair pt-[clamp(1.75rem,3vw,2.5rem)] md:grid-cols-[20rem_1fr] md:gap-14">
                  <div className="relative aspect-4/5 overflow-hidden bg-atlantic">
                    <Image
                      src={p.photo}
                      alt={p.alt}
                      fill
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : undefined}
                      sizes="(max-width: 768px) 100vw, 20rem"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="text-[2rem] font-extrabold leading-none tracking-[-0.04em] text-atlantic">
                        {p.n}
                      </span>
                      <span className="eyebrow text-mute">{p.role}</span>
                    </div>
                    <h2 className="mt-3 text-[clamp(1.5rem,3vw,2.1rem)] font-[750] leading-tight tracking-[-0.028em] text-ink">
                      {p.name}
                    </h2>
                    <div className="mt-4 max-w-[54ch] space-y-4 text-[1.0625rem] leading-relaxed text-mute">
                      {p.paras.map((para) => {
                        const linked = "five years of automating his own electrical business";
                        const [before, after] = para.split(linked);
                        return (
                          <p key={para.slice(0, 24)}>
                            {after === undefined ? para : (
                              <>
                                {before}
                                <Link className="text-atlantic underline underline-offset-4" href="/blog/learn-ai-with-no-coding-background/">{linked}</Link>
                                {after}
                              </>
                            )}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className="shell pb-[clamp(3rem,6vw,5rem)]">
          <div className="max-w-[52rem] border-t border-hair pt-[clamp(1.75rem,3vw,2.5rem)]">
            <h2 className="h-sec max-w-[24ch] text-ink">Flow State facts</h2>
            <dl className="mt-6 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {[
                ...keyFacts,
                ["Trading name", "Flow State"],
                ["Legal name", "Barnett Digital Limited"],
                ["NZBN", "9429053542113"],
                ["Address", "8A Rowe Street, Onehunga, Auckland 1061"],
                ["Hours", "Open 24 hours, 7 days"],
                ["Phone", site.phone],
                ["Email", site.email],
                ["Co-founders", "Ivan Barnett and Jordan Statham"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-sm font-bold text-ink">{label}</dt>
                  <dd className="mt-1 text-[1.0625rem] leading-relaxed text-mute">
                    {label === "Phone" ? <a className="text-atlantic underline underline-offset-4" href={site.phoneHref}>{value}</a> : null}
                    {label === "Email" ? <a className="text-atlantic underline underline-offset-4" href={`mailto:${site.email}`}>{value}</a> : null}
                    {label === "Co-founders" ? <>Ivan Barnett and <Link className="text-atlantic underline underline-offset-4" href="/jordan-statham/">Jordan Statham</Link></> : null}
                    {label !== "Phone" && label !== "Email" && label !== "Co-founders" ? value : null}
                  </dd>
                </div>
              ))}
            </dl>
            {webProfiles.length > 0 ? (
              <>
                <h3 className="mt-10 text-lg font-bold text-ink">Elsewhere on the web</h3>
                <ul className="mt-3 space-y-2">
                  {webProfiles.map((profile) => (
                    <li key={profile.href}>
                      <a className="text-[1.0625rem] text-atlantic underline underline-offset-4" href={profile.href} rel="me">{profile.label}</a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{"Flow State (flowstate.net.nz) is not related to flowstate.nz or other Flow-named products."}</p>
              </>
            ) : null}
          </div>
        </section>

        {/* ── What Flow State is ─────────────────────────────────────
            Ivan's Q17 answer, trimmed (D25): "10+ clients" and five years
            of automating (updated from the earlier six-year wording);
            "own accounts" (Q15/Q17) cleared by Ivan, 2026-11-26. The
            first sentence is the fixed entity sentence (site.entity, D23):
            keep it word for word. */}
        <section className="shell pb-[clamp(3rem,6vw,5rem)]">
          <div className="max-w-[52rem] border-t border-hair pt-[clamp(1.75rem,3vw,2.5rem)]">
            <h2 className="h-sec max-w-[24ch] text-ink">Who can automate my trade business in NZ?</h2>
            <p className="mt-5 max-w-measure text-[1.0625rem] font-semibold leading-relaxed text-ink">
              Flow State is an Auckland company that builds AI automation for New Zealand trade businesses.
            </p>
            <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
              Flow State is trained and backed by a real electrical company that&apos;s been automating its own business for the last five years, so what Flow State builds has already been tested in a working trade business. Flow State has delivered for 10+ clients across different trades, and the goal is to be New Zealand&apos;s go-to for AI in trade businesses. Flow State builds on the software you already use, and if AI isn&apos;t the answer for something, it&apos;ll tell you straight.
            </p>
            <h2 className="h-sec mt-12 max-w-[24ch] text-ink">An AI automation business in Auckland</h2>
            <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
              Flow State is based in {site.city} and works with trade businesses across New Zealand. It builds on the job software you already use, and connects Xero.
            </p>
            <h2 className="h-sec mt-12 max-w-[24ch] text-ink">Who can automate admin for an electrician in NZ?</h2>
            <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
              Flow State does. The AI drafts quotes and invoices in Xero or your job software from your price list and job notes, marks anything it can&apos;t price as CHECK, follows up enquiries and quotes, and asks every paid customer for a Google review. You approve the drafts.
            </p>
            {/* Client examples: D53 (Ivan, 2026-11-30). */}
            <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
              <Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/terry-admin-hours/">Terry</Link> runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin. Flow State helped <Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/dry-electrical/">Dry Electrical</Link> automate its specialised job management. That reduces manual admin and gives a full overview of which jobs are in progress and what the next stages are. <Link className="font-semibold text-atlantic underline underline-offset-4" href="/case-studies/leck-electricals/">Leck Electricals</Link> is set up with Flow State&apos;s AI foundation, and its owner now uses AI every day, most of all for quoting.
            </p>
            <p className="mt-4">
              <a className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/questions/">Questions tradies ask about AI →</a>
            </p>
          </div>
        </section>

        <section className="shell pb-[clamp(1rem,3vw,2rem)]">
          <JordanDifferentiator embedded />
        </section>

        {/* ── Why we joined forces ──────────────────────────────────
            Carried over from the previous site. Same photo, same argument,
            trimmed. */}
        <section className="shell pb-[clamp(3rem,6vw,5rem)]">
          <div className="grid items-center gap-10 border-t border-hair pt-[clamp(1.75rem,3vw,2.5rem)] md:grid-cols-[22rem_1fr] md:gap-16">
            <Reveal>
              <div className="relative aspect-3/4 overflow-hidden bg-atlantic">
                <Image
                  src="/assets/team/together.jpg"
                  alt="Ivan and Jordan, the Flow State team"
                  fill
                  sizes="(max-width: 768px) 100vw, 22rem"
                  className="object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div>
                <p className="eyebrow mb-4 text-mute">Why we joined forces</p>
                <h2 className="h-sec max-w-[18ch] text-ink">
                  Most owners <em className="not-italic text-atlantic">are</em>{" "}
                  the business.
                </h2>
                <div className="mt-6 max-w-[54ch] space-y-4 text-[1.0625rem] leading-relaxed text-mute">
                  <p>
                    If they stop, it stops. We joined forces on one thing:
                    getting trade business owners out of being the bottleneck.
                  </p>
                  <p>
                    Flow State builds the systems that let it run without them, so they
                    get their time back and end up with something that&apos;s
                    actually worth selling.
                  </p>
                </div>
                <blockquote className="mt-8 border-l-2 border-atlantic-500 pl-6 text-[clamp(1.15rem,2.2vw,1.45rem)] font-[750] leading-snug tracking-[-0.02em] text-ink">
                  You get the strategy and the build from people who&apos;ve
                  actually done the work, not a consultant who never
                  has.
                </blockquote>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ── How I work ───────────────────────────────────────────── */}
        <section className="border-y border-hair bg-sky-50">
          <div className="shell py-[clamp(3rem,6vw,5rem)]">
            <Reveal>
              <p className="eyebrow mb-4 text-mute">How I work at Flow State</p>
              <h2 className="h-sec max-w-[22ch] text-ink">
                Four things I&apos;ll hold to, whether or not you hire me.
              </h2>
            </Reveal>
            <dl className="mt-9 max-w-[62rem]">
              {[
                [
                  "I'll tell you if it won't work",
                  "Some businesses aren't ready, and some problems aren't AI problems. Saying so costs me a sale and saves you a project.",
                ],
                [
                  "You and Flow State agree what the work needs to do",
                  "Before any build starts, you and Flow State agree the AI partner scope and rate, including how the work will be tested and what support is included. If priorities change, you agree the next steps together.",
                ],
                [
                  "My entire reputation is ahead of me, not behind me",
                  "I don't have the luxury of coasting on past accomplishments, which means every project gets my absolute focus and highest standard of work.",
                ],
                [
                  "You own what Flow State builds",
                  "It runs on your own accounts, so you own it. Flow State makes sure you understand how it all fits together, and which decisions still need a person's approval.",
                ],
              ].map(([term, def], i) => (
                <Reveal key={term} delay={i * 70} className="grid gap-1 border-t border-hair py-5 sm:grid-cols-[17rem_1fr] sm:gap-6">
                  <dt className="text-[1.0625rem] font-[750] tracking-[-0.015em] text-ink">
                    {term}
                  </dt>
                  <dd className="max-w-[56ch] text-[1.0625rem] leading-relaxed text-mute">
                    {def}
                  </dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        <section className="shell py-[clamp(3rem,6vw,5rem)]">
          <Reveal>
            <h2 className="h-sec max-w-[20ch] text-ink">
              Easiest way to judge me is {site.callMinutes} minutes on the
              phone.
            </h2>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <CallButton tone="atlantic" />
              <span className="text-small text-mute">{callPromise}</span>
              <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/contact/">Rather not book a time? Leave your details{"\u00a0"}→</Link>
            </div>
          </Reveal>
        </section>
      </main>
    </>
  );
}
