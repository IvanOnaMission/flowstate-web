import CallButton from "@/components/CallButton";
import FlowCheck from "./FlowCheck";

const stages = [
  ["F", "Find the friction", "Walk through five recent jobs with the people doing them. Where did the work wait, and what did someone have to chase?"],
  ["L", "Lay the foundations", "Agree on the details the office needs. Bring together your rules, examples and approved tools. Decide who can see what."],
  ["O", "Optimise operations", "Build one fix around how you work. Test it on past jobs and train the team to catch a missing detail before anything goes out."],
  ["W", "Watch and refine", "Check what the team actually uses. Compare the next jobs with the first five, fix what still gets stuck and map the next six months."],
] as const;

export default function FlowFramework({ detailed = false }: { detailed?: boolean }) {
  return (
    <section className="scroll-mt-24" id="flow" aria-labelledby="flow-title">
      <p className="eyebrow text-atlantic">The FLOW Framework</p>
      <h2 id="flow-title" className="h-sec mt-4 max-w-[26ch] text-ink">
        If the quote took 20 minutes, why did it go out on Thursday?
      </h2>
      <p className="mt-5 max-w-measure text-lg leading-relaxed text-mute">
        Imagine the site visit was on Monday. The office spent the next three days waiting to hear who was supplying the fittings. A faster quote template would still leave you waiting.
      </p>
      <dl className="mt-7 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-hair p-6">
          <dt className="font-bold text-ink">Before · back at the office</dt>
          <dd className="mt-2 leading-relaxed text-mute">“Replace six fittings.” The estimator has to ring the crew before they can price the job.</dd>
        </div>
        <div className="rounded-2xl bg-sky-50 p-6">
          <dt className="font-bold text-atlantic">After · still on site</dt>
          <dd className="mt-2 leading-relaxed text-ink">A prompt asks who supplies the fittings. The answer goes into a draft. Your estimator checks the scope, quantities and price before sending.</dd>
        </div>
      </dl>
      <ol className="mt-9 grid gap-6 md:grid-cols-2">
        {stages.map(([letter, name, copy]) => (
          <li key={letter} className="flex items-start gap-4 border-t border-hair pt-5">
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-atlantic text-xl font-extrabold text-sky">{letter}</span>
            <div>
              <h3 className="text-xl font-bold text-ink">{name}</h3>
              <p className="mt-2 leading-relaxed text-mute">{copy}</p>
            </div>
          </li>
        ))}
      </ol>
      {detailed ? (
        <>
          <FlowCheck />
          <p className="mt-8 max-w-measure leading-relaxed text-mute">Bring one recent job to a free 30-minute call. We’ll compare a process change, a feature you already pay for and a custom build. If there’s a fit, we’ll agree on a plan, scope and rate before any work begins.</p>
          <CallButton tone="atlantic" className="mt-5">Walk through a job with Ivan</CallButton>
        </>
      ) : (
        <a href="/services/#flow-check" className="press mt-7 inline-flex min-h-11 items-center justify-center rounded-full bg-atlantic px-6 py-4 font-bold text-white">
          Check where my team loses time →
        </a>
      )}
    </section>
  );
}
