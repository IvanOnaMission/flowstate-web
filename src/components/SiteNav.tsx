import Link from "next/link";
import { footerNav, nav, site } from "@/lib/site";
import CallButton from "./CallButton";

/**
 * Two grounds, one component.
 *
 * `dark` is the home page, where the nav sits transparent over the full-bleed
 * hero. `light` is every other page, where it sits on white with a hairline
 * under it. The wordmark is set in type — there is no logo mark on the site
 * (spec §4.6); the locked SVG is for merch.
 */
export default function SiteNav({ ground = "light" }: { ground?: "light" | "dark" }) {
  const dark = ground === "dark";

  return (
    <header
      className={
        dark
          ? "relative z-20 on-dark"
          : "relative z-20 border-b border-hair bg-white"
      }
    >
      <div className="shell flex items-center justify-between gap-3 py-3 lg:gap-6 lg:py-[1.375rem]">
        <Link
          href="/"
          className={`inline-flex min-h-11 items-center text-[1.0625rem] font-[750] tracking-[-0.015em] ${
            dark ? "text-white" : "text-ink"
          }`}
        >
          {site.name}
        </Link>

        {/* Desktop: links sit between the wordmark and the button. */}
        <nav aria-label="Main" className="hidden gap-12 text-base lg:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className={link(dark)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <CallButton
            tone={dark ? "sky" : "atlantic"}
            className="!px-[1.125rem] !py-2.5 !text-small lg:!px-[1.375rem] lg:!py-3"
          />
          {/* Room for the phone Menu toggle, which lives in <details> below
              and is positioned onto this row. */}
          <span aria-hidden="true" className="w-[4.5rem] shrink-0 lg:hidden" />
        </div>
      </div>

      {/*
        Phone menu (D65). One header row: wordmark, Book a call, Menu. Menu
        drops down every page (the four top links plus Questions, About and
        Contact), which is why the footer's page list hides on phones. A
        native <details>: it opens and closes with JS off, from the keyboard
        (Tab to Menu, Enter), and can't get stuck open, because every page
        renders its own SiteNav, so navigating closes it. The <summary> is
        lifted onto the header row; on phones the shell's side padding is the
        whole gutter, so right-aligning to it lines up with the row.
      */}
      <details className="group lg:hidden">
        <summary
          className={`${link(dark)} absolute right-[clamp(1.25rem,4vw,2.75rem)] top-3 cursor-pointer list-none gap-1.5 text-base font-semibold [&::-webkit-details-marker]:hidden`}
        >
          Menu
          <svg
            aria-hidden="true"
            viewBox="0 0 12 12"
            className="size-3 transition-transform duration-200 group-open:rotate-180"
          >
            <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        </summary>
        <nav
          aria-label="Main"
          className={`shell flex flex-col pb-3 text-base ${
            dark ? "" : "border-t border-hair"
          }`}
        >
          {footerNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`${link(dark)} !justify-start border-b ${
                dark ? "border-white/10" : "border-hair"
              } last:border-b-0`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </details>
    </header>
  );
}

/** 44 x 44 px tap target from padding and min size, not a bigger font (D64,
 *  Fitts's law). `.press` gives the one-frame press state; its transition is
 *  unlayered, so the property list is re-stated as important to keep the
 *  colour easing on hover. */
function link(dark: boolean) {
  const base =
    "press inline-flex min-h-11 min-w-11 items-center justify-center whitespace-nowrap " +
    "![transition-property:transform,color]";
  return dark
    ? `${base} text-white/75 hover:text-white`
    : `${base} text-mute hover:text-ink`;
}
