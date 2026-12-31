"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import CallButton from "./CallButton";

/** Pages that are themselves the booking step, plus the bonus playbook and
 *  the cybersecurity checklist (its own audit button and a sticky score the
 *  bar would cover). */
const HIDDEN_ON = [
  "/contact",
  "/contact/thanks",
  "/playbook/more-customers",
  "/playbook/cybersecurity",
];

/**
 * Phones only: a full-width "Book a free call" bar in the thumb zone (D64,
 * Fitts's law).
 *
 * It shows once the page's top call button (the lowest one on the first
 * screen, so the hero's where there is one, else the nav's) has scrolled up
 * out of view, and steps aside while a form field has focus or the footer is
 * coming into view, so it never covers a field or the footer's own options.
 * It also steps aside while any later call button on the page is on screen,
 * so there are never two of the same button in view.
 * The footer check reaches one bar-height below the screen, so the bar is gone
 * before the last lines above the footer could sit under it, and no spacer is
 * needed.
 *
 * Fixed position, so it never shifts layout. It slides with transform on the
 * motion tokens; under reduced motion the global rule in globals.css makes
 * that instant. With JS off it stays in its server-rendered hidden state
 * (off screen, `visibility: hidden`), so it simply doesn't appear.
 */
export default function StickyCall() {
  const pathname = usePathname() ?? "/";
  const path = pathname.replace(/\/+$/, "") || "/";
  const off = HIDDEN_ON.includes(path);

  const [pastHero, setPastHero] = useState(false);
  const [nearFooter, setNearFooter] = useState(false);
  const [otherCall, setOtherCall] = useState(false);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (off || typeof IntersectionObserver === "undefined") return;

    const buttons = Array.from(
      document.querySelectorAll<HTMLElement>("[data-call]"),
    ).filter((el) => !el.closest("[data-sticky-call]"));
    const firstScreen = buttons.filter(
      (el) => el.getBoundingClientRect().top + window.scrollY < window.innerHeight,
    );
    const target = firstScreen[firstScreen.length - 1] ?? buttons[0];

    const observers: IntersectionObserver[] = [];

    if (target) {
      const io = new IntersectionObserver(([e]) => {
        // Past it only when it left through the top, not while still below.
        setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0);
      });
      io.observe(target);
      observers.push(io);
    }

    const later = buttons.filter((el) => el !== target && !firstScreen.includes(el));
    if (later.length) {
      const seen = new Set<Element>();
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setOtherCall(seen.size > 0);
      });
      later.forEach((el) => io.observe(el));
      observers.push(io);
    }

    const footers = document.querySelectorAll("footer");
    const footer = footers[footers.length - 1];
    if (footer) {
      const io = new IntersectionObserver(
        ([e]) => setNearFooter(e.isIntersecting),
        { rootMargin: "0px 0px 80px 0px" },
      );
      io.observe(footer);
      observers.push(io);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, [off, pathname]);

  useEffect(() => {
    if (off) return;
    const isField = (t: EventTarget | null) =>
      t instanceof Element && t.matches("input, textarea, select");
    const onIn = (e: FocusEvent) => setTyping(isField(e.target));
    const onOut = (e: FocusEvent) => setTyping(isField(e.relatedTarget));
    document.addEventListener("focusin", onIn);
    document.addEventListener("focusout", onOut);
    return () => {
      document.removeEventListener("focusin", onIn);
      document.removeEventListener("focusout", onOut);
    };
  }, [off]);

  if (off) return null;

  const show = pastHero && !nearFooter && !otherCall && !typing;

  return (
    <div
      data-sticky-call=""
      role="region"
      aria-label="Book a call"
      aria-hidden={!show}
      inert={!show}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-hair bg-white/95 px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur-[10px] md:hidden"
      style={{
        transform: show ? "none" : "translateY(100%)",
        visibility: show ? "visible" : "hidden",
        // Hidden: slide out first, then drop out of the tab order and
        // accessibility tree. Shown: visible at once, then slide in.
        transition: show
          ? "transform var(--dur-base) var(--ease-out-soft), visibility 0s"
          : "transform var(--dur-base) var(--ease-out-soft), visibility 0s linear var(--dur-base)",
      }}
    >
      <CallButton tone="atlantic" className="w-full !min-h-14">
        Book a free call
      </CallButton>
    </div>
  );
}
