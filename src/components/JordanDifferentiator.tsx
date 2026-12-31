import Link from "next/link";

/** Quiz URL for the free workbook and automations PDF. Change this in one place. */
export const freeQuizHref = "/essentials/";

const card =
  "rounded-2xl border border-hair bg-white p-[clamp(1.25rem,2vw,1.75rem)]";

export function FreeAssetCards() {
  return (
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      <article className={card}>
        <p className="eyebrow text-atlantic">Free</p>
        <h3 className="mt-3 text-xl font-bold text-ink">The workbook</h3>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute">
          Takes a trade business from zero AI experience all the way to having it fully adopted. Each stage has videos and prompts.
        </p>
      </article>
      <article className={card}>
        <p className="eyebrow text-atlantic">Free</p>
        <h3 className="mt-3 text-xl font-bold text-ink">Over 100 automations</h3>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute">
          A PDF of over 100 automations Flow State has been putting into real businesses. Each one has been verified and tested.
        </p>
      </article>
    </div>
  );
}

export function FreeQuizLink({ className = "" }: { className?: string }) {
  return (
    <p className={className}>
      <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline decoration-atlantic/30 underline-offset-4 hover:decoration-atlantic" href={freeQuizHref}>
        Take the quick quiz to get them free
      </Link>
    </p>
  );
}

/** Short proof block. The home page uses the band; inner pages embed it. */
export default function JordanDifferentiator({ embedded = false }: { embedded?: boolean }) {
  const body = (
    <>
      <p className="eyebrow mb-4 text-atlantic">Why Flow State</p>
      <h2 className="h-sec max-w-[28ch] text-ink">Over 35 hours a week back in Jordan Statham&apos;s own electrical business.</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {["Over 35 hours a week of manual admin back", "Quotes come back almost fully built", "An AI assistant with its own email and phone", "150 reviews added in three months"].map((item) => (
          <li key={item} className="rounded-2xl border border-hair bg-white px-5 py-4 text-[1.0625rem] font-semibold leading-snug text-ink">{item}</li>
        ))}
      </ul>
      <p className="mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
        That is Jordan Statham&apos;s own electrical business, Conduction Company, in Auckland. He has been automating it for about 5 years. New tools are tested there first, not inside a client&apos;s business.{" "}
        <Link className="font-semibold text-atlantic underline underline-offset-4" href="/jordan-statham/">About Jordan</Link>
      </p>
      <p className="mt-4 max-w-measure text-[1.0625rem] leading-relaxed text-mute">
        That work, plus the work with clients, is where these two resources come from. They are free, and they are not part of Business Essentials.
      </p>
      <FreeAssetCards />
      <FreeQuizLink className="mt-6" />
    </>
  );
  if (embedded) return <div className="mt-12 border-t border-hair pt-9">{body}</div>;
  return (
    <section className="border-b border-hair bg-sky-50">
      <div className="shell py-[clamp(3rem,6vw,5rem)]">{body}</div>
    </section>
  );
}
