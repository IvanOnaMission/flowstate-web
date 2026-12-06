import type { Metadata } from "next";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import UseCaseBrowser from "@/components/UseCaseBrowser";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise } from "@/lib/site";
import PageFreshness from "@/components/PageFreshness";

const path = "/ai-use-cases-for-trades/";
const title = "AI use cases for trades businesses";
const description = "A priority list of AI automations for NZ trade businesses. Red means do these first. Switch the list to see the electrical extras.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/hero/workshop-hook.jpg"] },
};

const key = [
  ["bg-red-50 text-red-800", "Do first", "Highest priority. Start here."],
  ["bg-amber-50 text-amber-950", "Medium", "Worth doing after the red ones."],
  ["bg-emerald-50 text-emerald-900", "Lower", "Useful, and it can wait."],
] as const;

export default function Page() {
  return (
    <>
      <SiteNav />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[46rem]">
          <p className="eyebrow mb-5 text-atlantic">Use cases</p>
          <h1 className="h-hero max-w-[18ch] text-ink">AI use cases for trades businesses</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 text-[1.125rem] leading-relaxed text-ink">
            Most of these are already built and running inside real New Zealand trades businesses.
          </p>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-mute">
            A list of automations Flow State can set up, with the most useful and easiest ones first. Each card says what it does, how effective it is, and how hard it is to build.
          </p>
          <p className="mt-4 text-[1.0625rem] leading-relaxed text-mute">
            The colour is only the priority. Impact and difficulty are written in words, so red never means two things.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {key.map(([tone, label, note]) => (
              <li key={label} className="flex items-center gap-2 rounded-full border border-hair bg-white py-1 pl-1 pr-3">
                <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${tone}`}>{label}</span>
                <span className="text-sm text-mute">{note}</span>
              </li>
            ))}
            <li className="flex items-center gap-2 rounded-full border border-hair bg-white py-1 pl-1 pr-3">
              <span className="rounded-full border border-hair bg-white px-2.5 py-1 text-xs font-bold text-ink">Already running</span>
              <span className="text-sm text-mute">In use in a real trades business. No tag means it is a new idea, or not live yet.</span>
            </li>
          </ul>
          <UseCaseBrowser />
          <div className="mt-12 border-t border-hair pt-9">
            <h2 className="text-xl font-bold text-ink">Want the full list to keep?</h2>
            <p className="mt-3 max-w-[62ch] text-[1.0625rem] leading-relaxed text-mute">
              The workbook and the PDF of over 100 automations are free after a short quiz. They are not part of Business Essentials.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <FreeQuizLink />
              <CallButton tone="atlantic" />
            </div>
            <p className="mt-3 text-small text-mute">{callPromise}</p>
          </div>
        </article>
      </main>
    </>
  );
}
