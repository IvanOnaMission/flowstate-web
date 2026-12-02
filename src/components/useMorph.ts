"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

/** How long the shell takes to grow from the button into the panel (P2). */
export const MORPH_MS = 320;

/**
 * Grows one element from its old box into its new box (D64 P2).
 *
 * While not done, every render records the shell's box and corner radius.
 * When `done` turns true the shell has already laid out as the panel. Rather
 * than animating width and height (which reflows the parent: an auto-width
 * grid column collapses with it and the end box moves), the shell keeps its
 * final layout and a clip-path animates from the old button's box, inset
 * into the new one, out to the full panel. The visible shape is the same node
 * growing continuously from where the button was; nothing around it moves.
 * Web Animations API only, no library. Reduced motion: no animation at all.
 */
export function useMorphFlip<T extends HTMLElement>(done: boolean) {
  const ref = useRef<T>(null);
  // Page coordinates, so a scroll between "sending" and "done" can't skew it.
  const last = useRef<{ x: number; y: number; w: number; h: number; radius: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    if (!done) {
      last.current = { x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, radius };
      return;
    }
    const from = last.current;
    last.current = null;
    if (!from || typeof el.animate !== "function") return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = r.left + scrollX;
    const y = r.top + scrollY;
    const top = from.y - y;
    const left = from.x - x;
    const right = x + r.width - (from.x + from.w);
    const bottom = y + r.height - (from.y + from.h);
    const fromRadius = Math.min(from.radius, from.h / 2, from.w / 2);
    const toRadius = Math.min(radius, r.height / 2, r.width / 2);
    el.animate(
      [
        { clipPath: `inset(${top}px ${right}px ${bottom}px ${left}px round ${fromRadius}px)` },
        { clipPath: `inset(0px 0px 0px 0px round ${toRadius}px)` },
      ],
      { duration: MORPH_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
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
