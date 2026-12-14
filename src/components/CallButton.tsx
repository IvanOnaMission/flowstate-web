import { site } from "@/lib/site";

/**
 * The only conversion on the public site. Every instance points at the
 * enquiry page, where a short form comes before the calendar, so there is one
 * thing to change if it ever moves.
 *
 * Deliberately a plain <a>, not next/link: /workflow-diagnostic/ is a static page in
 * public/, not an app route, so it needs a normal full-page navigation.
 */
export default function CallButton({
  tone = "sky",
  children = "Book a call",
  className = "",
}: {
  tone?: "sky" | "atlantic" | "ghost" | "gold";
  children?: React.ReactNode;
  className?: string;
}) {
  // `.press` (globals.css) scales on :active inside one frame and sets the
  // micro duration and easing; it is unlayered, so the property list is
  // re-stated as important to keep the hover lift, shadow and colour easing.
  const base =
    "press inline-flex items-center justify-center rounded-full font-bold text-base " +
    "px-8 py-[1.0625rem] min-h-11 min-w-11 cursor-pointer " +
    "![transition-property:transform,translate,box-shadow,filter,background] hover:-translate-y-0.5";

  const tones = {
    sky: "bg-sky text-atlantic hover:brightness-107 hover:shadow-[0_16px_34px_-14px_rgba(196,248,255,.6)]",
    atlantic:
      "bg-atlantic text-white hover:brightness-112 hover:shadow-[0_16px_32px_-14px_rgba(15,75,112,.6)]",
    ghost:
      "bg-white/[.08] text-white border border-white/30 backdrop-blur-[10px] hover:bg-white/[.17]",
    // Booking gold (globals.css): ink on gold is 9.87:1. Used on light ground.
    gold: "bg-gold text-ink hover:brightness-105 hover:shadow-[0_16px_32px_-14px_rgba(6,40,61,.45)]",
  } as const;

  return (
    <a
      href={site.booking}
      data-call=""
      className={`${base} ${tones[tone]} ${className}`}
    >
      {children}
    </a>
  );
}
