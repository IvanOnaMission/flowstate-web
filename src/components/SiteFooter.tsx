import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { answerPages } from "@/lib/answers";
import EmailSignup from "./EmailSignup";

/** Each link is a 44 x 44 px tap target (D64, Fitts's law): the height
 *  replaces the old 12 px gap between rows, so the rhythm barely moves. */
const footerLink =
  "inline-flex min-h-11 min-w-11 items-center text-mute transition-colors duration-200 hover:text-ink";

export default function SiteFooter() {
  return (
    <footer className="border-t border-hair bg-sky-50">
      {/* Secondary to the call, deliberately. Someone who isn't ready to book
          can still leave an address instead of leaving. */}
      <div className="shell border-b border-hair py-10 md:py-12">
        <div className="grid gap-7 md:grid-cols-[1fr_auto] md:items-center md:gap-14">
          <div>
            <h2 className="text-[clamp(1.25rem,2.4vw,1.6rem)] font-extrabold leading-tight tracking-[-0.025em] text-ink">
              Not ready for a call?
            </h2>
            <p className="mt-3 max-w-[46ch] text-[1rem] leading-relaxed text-mute">
              I send the odd email about what I&apos;m actually building for
              trade businesses and what&apos;s working. No schedule, no fluff,
              unsubscribe whenever.
            </p>
          </div>
          <EmailSignup />
        </div>
      </div>

      {/* Phones get less padding and smaller gaps, so the footer is a short
          scroll (the 2 Dec readability preview). Desktop spacing is unchanged. */}
      <div className="shell flex flex-col gap-6 py-8 md:flex-row md:items-start md:justify-between md:gap-8 md:py-14">
        <div>
          <p className="text-[1.0625rem] font-[750] tracking-[-0.015em] text-ink">
            {site.name}
          </p>
          <p className="mt-2 max-w-[34ch] text-base leading-relaxed text-mute">
            {site.tagline}. Based in {site.city}, working with trade businesses
            across New Zealand.
          </p>
          <p className="mt-3 max-w-[36ch] text-small leading-relaxed text-mute">
            Flow State is an Auckland-based AI consultancy helping New Zealand trades businesses, founded by Ivan Barnett and Jordan Statham.
          </p>
        </div>

        {/* Phones: hidden, because the header's Menu already lists every
            page (D65). Desktop keeps it, since its top nav shows only four. */}
        <div className="hidden flex-col items-start text-base md:flex">
          <p className="eyebrow mb-1 text-mute">Pages</p>
          {footerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={footerLink}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start text-base">
          <p className="eyebrow mb-1 text-mute">Questions</p>
          {answerPages.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={footerLink}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex flex-col items-start text-base">
          <p className="eyebrow mb-1 text-mute">Get hold of me</p>
          <a
            href={`mailto:${site.email}`}
            className={footerLink}
          >
            {site.email}
          </a>
          <a
            href={site.phoneHref}
            className={footerLink}
          >
            {site.phone}
          </a>
        </div>
      </div>

      <div className="shell flex flex-wrap items-center justify-between gap-x-8 border-t border-hair py-4">
        <p className="text-small text-mute">
          &copy; {new Date().getFullYear()} {site.name}. Built in {site.city}.
        </p>
        <Link href="/privacy/" className={`${footerLink} text-small`}>
          Privacy
        </Link>
      </div>
    </footer>
  );
}
