"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** How long the shell takes to grow from the button into the panel (P2). */
export const MORPH_MS = 320;

/**
 * Grows one element from its old box into its new box (FLIP, D64 P2).
 *
 * While not done, every render records the shell's box and corner radius.
 * When `done` turns true the shell has already re-laid out as the panel, so
 * this animates width, height, radius and position from the recorded box to
 * the new one with the Web Animations API. No animation library: the site
 * bundle stays within the D64 budget. Reduced motion: no animation at all.
 */
export function useMorphFlip<T extends HTMLElement>(done: boolean) {
  const ref = useRef<T>(null);
  // Page coordinates, so a scroll between "sending" and "done" can't skew it.
  const last = useRef<{ x: number; y: number; w: number; h: number; radius: string } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!done) {
      const r = el.getBoundingClientRect();
      last.current = {
        x: r.left + scrollX,
        y: r.top + scrollY,
        w: r.width,
        h: r.height,
        radius: getComputedStyle(el).borderRadius,
      };
      return;
    }
    const from = last.current;
    last.current = null;
    if (!from || typeof el.animate !== "function") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = el.getBoundingClientRect();
    const radius = getComputedStyle(el).borderRadius;
    const overflow = el.style.overflow;
    el.style.overflow = "hidden";
    const anim = el.animate(
      [
        {
          width: `${from.w}px`,
          height: `${from.h}px`,
          borderRadius: from.radius,
          transform: `translate(${from.x - (to.left + scrollX)}px, ${from.y - (to.top + scrollY)}px)`,
        },
        { width: `${to.width}px`, height: `${to.height}px`, borderRadius: radius, transform: "none" },
      ],
      { duration: MORPH_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    const restore = () => {
      el.style.overflow = overflow;
    };
    anim.onfinish = restore;
    anim.oncancel = restore;
  });

  return ref;
}

/**
 * The confirmation's icon: starts as the spinner the button just showed and
 * crossfades to the check once that state has painted (two frames), so the
 * swap is a blur morph (P3), not a remount.
 */
export function useSettledIcon() {
  const [icon, setIcon] = useState<"spinner" | "check">("spinner");
  useEffect(() => {
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setIcon("check"));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return icon;
}
