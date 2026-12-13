import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import HoursBackCalculator from "./HoursBackCalculator";
import { VIDEO_POSTER, VIDEO_URL } from "./video";
import s from "./calculator.module.css";

const path = "/business-value-calculator/";
const title = "Business value calculator for trades businesses";
const description =
  "What is your trades business worth without you? Put in your revenue, profit and hours to see your true net profit, what a buyer might pay, and what taking hours off you adds.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title: `${title} | Flow State`, description, url: path, images: ["/assets/hero/workshop-hook.jpg"] },
};

/** Jordan's explainer. Renders only once video.ts has a URL, so the live page never shows an empty slot. */
function Video() {
  if (!VIDEO_URL) return null;
  const embed = /youtube\.com\/embed\/|youtube-nocookie\.com\/embed\/|player\.vimeo\.com\//.test(VIDEO_URL);
  return (
    <figure className={s.video} aria-labelledby="vid-cap">
      {embed ? (
        <iframe
          className={s.frame}
          src={VIDEO_URL}
          title="Jordan explains the business value calculator"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <video className={s.frame} src={VIDEO_URL} poster={VIDEO_POSTER || undefined} controls playsInline preload="metadata" />
      )}
      <figcaption id="vid-cap">
        Jordan explains the calculator, and what automation does for a trades business, in a few minutes.
      </figcaption>
    </figure>
  );
}

/**
 * The Hours Back Sale Calculator (Jordan, 13 Dec 2026). The figures, wording and maths are his
 * approved draft (13 Dec 2026); the sources are named in the notes at the foot of the page.
 * Not in the top nav on purpose: it is linked from pages where selling the business comes up.
 */
export default function BusinessValueCalculator() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <section className="shell pb-[clamp(3rem,6vw,4.5rem)] pt-[clamp(2.5rem,5vw,4rem)]">
          <div className={s.page}>
            <header>
              <p className="eyebrow mb-5 text-atlantic">Flow State</p>
              <h1 className="h-hero text-ink">
                What is your business worth <span className="text-atlantic">without you?</span>
              </h1>
              <p className="mt-6 text-[1.1rem] leading-relaxed text-mute">
                A buyer pays for profit they can keep without doing your job. Put in your own figures to see what your hours
                are costing you at sale, and what they would be worth if we took them off you. The starting figures are an
                example only.
              </p>
            </header>

            <Video />

            <HoursBackCalculator />

            <section className={s.notes} aria-labelledby="h-notes">
              <h2 id="h-notes" className={s.h2}>
                How this works
              </h2>
              <p>
                <strong>True net profit</strong> is what is left once someone is paid to do your hours. Plenty of owners say
                they make 20%, but that figure still has their own time in it for free. A buyer has to pay for that time.
              </p>
              <p>
                <strong>The benchmark.</strong> 8 to 12% is a decent net profit margin for a well-run trades business.
                Anything over 12% is ideal, the higher the better for a prospective purchaser.
              </p>
              <p>
                <strong>What it&apos;s worth.</strong> A trades business usually sells for 1 to 4 times its yearly net profit,
                with the owner&apos;s own pay never counted as profit. Where it lands depends on how much it still leans on
                the owner. A business that needs its owner for 40 hours a week sells for about 1.5 times. One that runs
                without them can reach about 4 times. We use a straight line between the two. Source: Dan Pollard,{" "}
                <em>Unleashed: Transform Your Trades Business</em> (2017).
              </p>
              <p>
                <strong>Automation.</strong> Every hour a week we take off you counts twice. Nobody has to be paid for it, so
                profit goes up. And the business leans on you less, so a buyer pays more for each dollar of that profit.
              </p>
              <h2 id="h-src" className={s.h2}>
                Where the benchmark comes from
              </h2>
              <p>
                <strong>Benchmark:</strong> 8-12% is based on the average figures Flow State sees in the well running trades
                businesses we work with, but is also backed by figures given by Dan Pollard, in his book <em>Unleashed</em>{" "}
                (2017). Dan built and sold an Auckland plumbing business, then went on to found Fergus, the job management
                software.
              </p>
              <p>
                For comparison, New Zealand construction trade businesses averaged about 10% profit before tax from 2021 to
                2025 (Stats NZ, Annual Enterprise Survey), however this figure doesn&apos;t always take out a wage/salary for
                the owner.
              </p>
              <p>
                These figures are an illustration, not a valuation. Talk to an accountant or a business broker before you
                rely on a number.
              </p>
            </section>
          </div>
        </section>
      </main>
    </>
  );
}
