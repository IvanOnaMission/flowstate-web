import type { Metadata } from "next";
import Link from "next/link";
import { QUOTE_TIP, mailLink } from "../../../../public/assets/plan/model.js";
import CopyPrompt from "./CopyPrompt";
import { FLOW, PAGE, PLAYS, type Play } from "./plays";

const title = "Getting more customers from the same lead volume | Flow State";
const description =
  "Five plays for a New Zealand trades business: same-day quotes, quote follow-ups, a clear handover, a review ask, and a faster reply to new enquiries. You check what goes out.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  robots: { index: false, follow: false },
  alternates: { canonical: PAGE.path },
  openGraph: { title, description, url: PAGE.path },
};

const call =
  "press inline-flex min-h-14 w-full items-center justify-center rounded-full bg-atlantic px-8 text-center text-base font-extrabold text-white shadow-[0_12px_28px_-16px_rgba(15,75,112,0.8)] hover:bg-[#1a6fa3] sm:w-auto sm:min-w-[16rem]";
const mail =
  "press inline-flex min-h-14 w-full items-center justify-center rounded-full border-[1.5px] border-atlantic bg-white px-8 text-center text-base font-extrabold text-atlantic hover:bg-[#f3f8fb] sm:w-auto sm:min-w-[16rem]";

function Icon({ name }: { name: Play["icon"] }) {
  const common = { className: "h-full w-full", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "quote") {
    return (
      <svg {...common}>
        <path d="M7 3.5h7l4 4V20a1.5 1.5 0 0 1-1.5 1.5h-9.5A1.5 1.5 0 0 1 5.5 20V5A1.5 1.5 0 0 1 7 3.5Z" />
        <path d="M14 3.5V8h4.5M8 12h8M8 16h5" />
      </svg>
    );
  }
  if (name === "bell") {
    return (
      <svg {...common}>
        <path d="M6 16.5V11a6 6 0 1 1 12 0v5.5" />
        <path d="M4.5 16.5h15" />
        <path d="M10 19a2 2 0 0 0 4 0" />
      </svg>
    );
  }
  if (name === "handover") {
    return (
      <svg {...common}>
        <path d="M8 4.5h8A1.5 1.5 0 0 1 17.5 6v13a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 19V6A1.5 1.5 0 0 1 8 4.5Z" />
        <path d="m9 12 2 2 4-4.5" />
      </svg>
    );
  }
  if (name === "star") {
    return (
      <svg {...common}>
        <path d="m12 3.5 2.2 4.6 5 .7-3.6 3.5.9 5.1L12 15.2 7.5 17.4l.9-5.1L4.8 8.8l5-.7L12 3.5Z" />
      </svg>
    );
  }
  return (
    <svg {...common}>
      <path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7A2.5 2.5 0 0 1 16.5 16H10l-4.2 3.2c-.5.4-1.3 0-1.3-.7V6.5Z" />
    </svg>
  );
}

export default function Page() {
  return (
    <main id="main" className="bg-white text-ink">
      <div className="shell pb-20 pt-6 sm:pt-10">
        <div className="mx-auto max-w-5xl">
          <Link href="/" className="inline-flex min-h-11 items-center" aria-label="Flow State home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/live/flowstate-logo-light.svg" alt="Flow State" width={96} height={40} />
          </Link>

          <p className="eyebrow mt-8 text-atlantic">{PAGE.eyebrow}</p>
          <h1 className="mt-3 max-w-[16ch] text-[clamp(2rem,6vw,3.25rem)] font-extrabold leading-[1.05] tracking-[-0.035em] text-balance">
            {PAGE.title}
          </h1>
          <p className="mt-4 text-xl font-semibold tracking-[-0.02em] text-atlantic">{PAGE.with}</p>
          <p className="mt-3 max-w-[42ch] text-[1.0625rem] leading-relaxed text-mute">{PAGE.lead}</p>

          <ol className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6" aria-label="From the enquiry to the next referral">
            {FLOW.map((label, i) => (
              <li key={label} className="relative rounded-2xl border border-hair bg-[#f6f8fa] px-3 py-4">
                <span className="grid size-8 place-items-center rounded-full bg-atlantic text-sm font-extrabold text-white">{i + 1}</span>
                <span className="mt-3 block text-sm font-bold leading-tight">{label}</span>
                {i < FLOW.length - 1 ? (
                  <span aria-hidden="true" className="absolute -right-2 top-5 hidden text-sm font-bold text-mute lg:block">→</span>
                ) : null}
              </li>
            ))}
          </ol>

          <p className="mt-6 max-w-[46ch] rounded-2xl border border-hair bg-[#f6f8fa] px-4 py-3 text-base leading-relaxed text-ink">
            {PAGE.check}
          </p>

          <div className="mt-10 grid gap-4">
            {PLAYS.map((play) => (
              <article key={play.n} className="rounded-[22px] border border-hair bg-[#f6f8fa] p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-atlantic ring-1 ring-hair">
                    <span className="block size-6">
                      <Icon name={play.icon} />
                    </span>
                  </span>
                  <div className="min-w-0">
                    <p className="text-label font-bold tracking-[0.14em] text-atlantic">{play.n}</p>
                    <h2 className="mt-1 text-[1.35rem] font-extrabold leading-tight tracking-[-0.03em]">{play.title}</h2>
                    <p className="mt-1 text-base font-semibold text-ink">{play.mechanism}</p>
                  </div>
                </div>
                <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto_1fr] sm:items-stretch">
                  <div className="rounded-2xl bg-white px-4 py-3 ring-1 ring-hair">
                    <p className="text-label font-bold tracking-[0.12em] text-mute">Before</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{play.before}</p>
                  </div>
                  <span aria-hidden="true" className="hidden items-center justify-center text-lg font-bold text-mute sm:flex">→</span>
                  <div className="rounded-2xl bg-white px-4 py-3 shadow-[inset_3px_0_0_#0f4b70] ring-1 ring-[#b7cfe0]">
                    <p className="text-label font-bold tracking-[0.12em] text-atlantic">After</p>
                    <p className="mt-1 text-base font-semibold leading-snug">{play.after}</p>
                  </div>
                </div>
                <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-mute">{play.detail}</p>
                {play.icon === "quote" ? (
                  <div className="mt-5 rounded-2xl border border-[#b7cfe0] bg-white p-4 shadow-[inset_0_1px_0_#fff,inset_3px_0_0_#0f4b70,0_10px_24px_-18px_rgba(15,75,112,0.45)] sm:p-5">
                    <p className="eyebrow text-atlantic">{QUOTE_TIP.kicker}</p>
                    <h3 className="mt-2 text-[1.2rem] font-extrabold leading-tight tracking-[-0.03em]">{QUOTE_TIP.title}</h3>
                    <ol className="mt-4 grid gap-4">
                      {QUOTE_TIP.stages.map((stage) => (
                        <li key={stage.n} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3">
                          <span className="grid size-8 place-items-center rounded-full bg-atlantic text-sm font-extrabold text-white">{stage.n}</span>
                          <div>
                            <h4 className="text-base font-extrabold leading-snug">Stage {stage.n}. {stage.title}</h4>
                            {stage.note ? <p className="mt-1 text-sm font-bold text-atlantic">{stage.note}</p> : null}
                            <p className="mt-2 text-base leading-relaxed text-mute">{stage.body}</p>
                            {stage.prompt ? (
                              <>
                                <pre className="mt-3 whitespace-pre-wrap rounded-2xl border border-hair bg-[#f6f8fa] p-4 font-sans text-[0.9375rem] font-semibold leading-relaxed text-ink">{stage.prompt}</pre>
                                <CopyPrompt text={stage.prompt} />
                              </>
                            ) : null}
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : null}
              </article>
            ))}
          </div>

          <section className="mt-8 rounded-[22px] bg-[#f6f8fa] px-5 py-7 sm:px-8">
            <h2 className="text-[clamp(1.6rem,3vw,2rem)] font-extrabold leading-tight tracking-[-0.03em]">
              Want this set up in the business?
            </h2>
            <p className="mt-3 max-w-[42ch] text-base leading-relaxed text-mute">
              Free 30-minute call. We&apos;ll look at the leads you already get, and the one job to fix first.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a className={call} href={PAGE.calendly}>
                Book a free 30-minute call
              </a>
              <a className={mail} href={mailLink("The more customers playbook")}>
                Send me an email
              </a>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
