import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import { FreeAssetCards, FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, conductionCompany, site } from "@/lib/site";
import { postHref, posts } from "@/lib/posts";

const path = "/jordan-statham/";
const title = "Jordan Statham: 5 years automating an NZ electrical business";
const description = "Over 35 hours a week of admin back in Jordan Statham's electrical business. Quotes come back almost fully built, and new tools are tested there first.";

const faqs = [
  {
    q: "Who is Jordan Statham?",
    a: "Jordan Statham is Partner, Business Strategy at Flow State. He is a registered electrician and electrical inspector, and he runs Conduction Company, an Auckland electrical business. He has been automating that business for about 5 years.",
  },
  {
    q: "Is Conduction Company a Flow State client?",
    a: "No. Conduction Company is Jordan's own electrical business. Flow State partnered with him to turn that trade experience into skills, automations and a roadmap of where AI fits in electrical companies. New AI tools get tested on his business first, not inside client businesses.",
  },
  {
    q: "What changed in Jordan's business?",
    a: "With Flow State, his business runs fully automated through Simpro. He saves over 35 hours a week of manual admin. Quotes come back almost fully built, an AI assistant has its own email and phone line, and a review system added 150 reviews in three months.",
  },
  {
    q: "How do I get the workbook and the automations PDF?",
    a: "They are free from Flow State, after a short quiz. The workbook takes a trade business from zero AI experience all the way to having it fully adopted, with videos and prompts for each stage. The PDF lists over 100 automations that have been put into real businesses, verified and tested.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/team/jordan.jpg"] },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${site.url}${path}#person`,
        name: "Jordan Statham",
        jobTitle: "Partner, Business Strategy",
        url: `${site.url}${path}`,
        image: `${site.url}/assets/team/jordan.jpg`,
        description,
        worksFor: [
          { "@id": `${site.url}/#organization` },
          conductionCompany,
        ],
        knowsAbout: ["Electrical contracting", "Simpro", "AI automation for trade businesses"],
      }} />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}${path}#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="eyebrow mb-5 text-atlantic">Jordan Statham</p>
          <h1 className="h-hero max-w-[18ch] text-ink">Over 35 hours a week of admin back.</h1>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {["Over 35 hours a week of manual admin back", "Quotes come back almost fully built", "An AI assistant with its own email and phone", "150 reviews added in three months"].map((item) => (
              <li key={item} className="rounded-2xl border border-hair bg-sky-50 px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">{item}</li>
            ))}
          </ul>
          <p className="mt-6 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Jordan Statham is Partner, Business Strategy at Flow State. He runs Conduction Company, his own Auckland electrical business, and has been automating it for about 5 years. It is the proving ground, not a paying client.
          </p>
          <div className="mt-8 grid items-start gap-8 sm:grid-cols-[16rem_1fr]">
            <Image src="/assets/team/jordan.jpg" alt="Jordan Statham, Partner, Business Strategy at Flow State" width={900} height={1200} sizes="(max-width: 639px) 100vw, 16rem" className="h-auto w-full max-w-[16rem] rounded-2xl" />
            <div>
              <p className="max-w-measure text-[1.0625rem] leading-relaxed text-mute">
                He is a registered electrician and electrical inspector. Flow State partnered with him to turn that trade experience into skills, automations and a roadmap of where AI fits in electrical companies.
              </p>
              <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
                New AI tools get tested on Jordan&apos;s business first, not inside client businesses. He also co-hosts the <Link className="font-semibold text-atlantic underline underline-offset-4" href="/live/">free live sessions</Link>.
              </p>
            </div>
          </div>

          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">What is running with Flow State</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            The business runs on Simpro, and it is fully automated through Simpro. The AI pulls supplier pricing into his catalogue and builds pre-builds.
          </p>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Conduction Company also has almost 700 Google reviews.
          </p>
          <p className="mt-6">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/case-studies/35-hours-a-week-back/">Over 35 hours a week back →</Link>
          </p>

          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">Jordan&apos;s posts</h2>
          <ul className="mt-5 max-w-measure space-y-3 text-[1.0625rem] leading-relaxed">
            {posts.filter((p) => p.author === "jordan").map((p) => (
              <li key={p.slug}>
                <Link className="font-semibold text-atlantic underline underline-offset-4" href={postHref(p)}>{p.h1}</Link>
              </li>
            ))}
          </ul>

          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">Free with Flow State, from that work and from client work</h2>
          <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
            Two resources come out of those 5 years on Jordan&apos;s business, plus the work with clients. They are free. They are not part of the paid build.
          </p>
          <FreeAssetCards />
          <FreeQuizLink className="mt-6" />

          <h2 className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">Questions</h2>
          {faqs.map((f) => (
            <div key={f.q} className="mt-8">
              <h3 className="max-w-[40ch] text-lg font-bold text-ink">{f.q}</h3>
              <p className="mt-3 max-w-measure text-[1.0625rem] leading-relaxed text-mute">{f.a}</p>
            </div>
          ))}

          <div className="mt-12"><CallButton tone="atlantic" /></div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
        </article>
      </main>
    </>
  );
}
