"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * Rubber band rail (D64, P4).
 *
 * Below 768px the list becomes a horizontal scroll-snap rail (pure CSS in
 * globals.css, so it scrolls with JS off). At ≥768px the CSS does nothing and
 * the list renders as the grid it always was.
 *
 * This component only adds the rubber band: dragging past either end moves
 * the rail by overscroll × 0.35 (capped at 64px), then a spring (stiffness
 * 400, damping 30) brings it back. Touch listeners are passive and only act
 * once a gesture is clearly horizontal, so vertical page scroll and native
 * momentum are never captured. Off under reduced motion.
 */
const NARROW = "(max-width: 767px)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const FACTOR = 0.35;
const CAP = 64;
const STIFFNESS = 400;
const DAMPING = 30;

export default function Rail({
  children,
  as: Tag = "div",
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const narrow = window.matchMedia(NARROW);
    const reduced = window.matchMedia(REDUCED);

    // A rail with nothing focusable inside still has to be reachable by
    // keyboard so the arrow keys can scroll it. Only while it is a rail.
    const syncTab = () => {
      if (narrow.matches) el.setAttribute("tabindex", "0");
      else el.removeAttribute("tabindex");
    };
    syncTab();
    narrow.addEventListener("change", syncTab);

    let raw = 0; // finger travel past the edge, before resistance
    let offset = 0; // what is drawn
    let frame = 0;

    const draw = (x: number) => {
      offset = x;
      el.style.transform = Math.abs(x) < 0.3 ? "" : `translate3d(${x.toFixed(2)}px,0,0)`;
    };
    const fromRaw = (r: number) => Math.sign(r) * Math.min(Math.abs(r) * FACTOR, CAP);
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const springBack = () => {
      stop();
      let x = offset;
      let v = 0;
      let prev = performance.now();
      const start = prev;
      const step = (now: number) => {
        const dt = Math.min((now - prev) / 1000, 1 / 30);
        prev = now;
        v += (-STIFFNESS * x - DAMPING * v) * dt;
        x += v * dt;
        if ((Math.abs(x) < 0.3 && Math.abs(v) < 8) || now - start > 600) {
          raw = 0;
          draw(0);
          frame = 0;
          return;
        }
        draw(x);
        frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const active = () => narrow.matches && !reduced.matches;

    // Move by one step of finger travel; returns true while the band is live.
    const pull = (delta: number) => {
      const max = el.scrollWidth - el.clientWidth;
      const left = el.scrollLeft;
      if (raw > 0 || (left <= 0 && delta > 0)) raw = Math.max(0, raw + delta);
      else if (raw < 0 || (left >= max - 1 && delta < 0)) raw = Math.min(0, raw + delta);
      else return;
      draw(fromRaw(raw));
    };

    const resume = () => {
      // Catch a rail that is still springing back.
      stop();
      raw = offset / FACTOR;
    };

    /* Touch: passive, so native scrolling and momentum are untouched. */
    let sx = 0;
    let sy = 0;
    let lastX = 0;
    let axis: "x" | "y" | null = null;

    const onTouchStart = (e: TouchEvent) => {
      if (!active() || e.touches.length !== 1) {
        axis = "y";
        return;
      }
      resume();
      sx = lastX = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      axis = null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (axis === "y" || e.touches.length !== 1) return;
      const t = e.touches[0];
      if (axis === null) {
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
        axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (axis === "y") return;
      }
      pull(t.clientX - lastX);
      lastX = t.clientX;
    };
    const onTouchEnd = () => {
      axis = null;
      if (offset !== 0) springBack();
    };

    /* Mouse: drag to scroll a narrow rail, with the same band at the ends. */
    let dragging = false;
    let moved = 0;
    let mx = 0;

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !active()) return;
      resume();
      dragging = true;
      moved = 0;
      mx = e.clientX;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const delta = e.clientX - mx;
      mx = e.clientX;
      moved += Math.abs(delta);
      if (moved > 4 && !el.hasPointerCapture(e.pointerId)) {
        el.setPointerCapture(e.pointerId);
        el.classList.add("rail--drag");
      }
      if (moved <= 4) return;
      const before = el.scrollLeft;
      if (offset === 0) el.scrollLeft = before - delta;
      // Whatever the scroll could not absorb goes into the band.
      if (el.scrollLeft === before || offset !== 0) pull(delta);
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove("rail--drag");
      if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
      if (offset !== 0) springBack();
    };
    // A drag is not a click on a link inside a card.
    const onClick = (e: MouseEvent) => {
      if (moved > 4) {
        e.preventDefault();
        e.stopPropagation();
        moved = 0;
      }
    };
    const onDragStart = (e: DragEvent) => {
      if (active()) e.preventDefault();
    };

    /* Keyboard: bring a focused card fully into view. */
    const onFocusIn = (e: FocusEvent) => {
      if (!narrow.matches || e.target === el) return;
      const card = [...el.children].find((c) => c.contains(e.target as Node));
      card?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
        behavior: reduced.matches ? "auto" : "smooth",
      });
    };

    const passive = { passive: true } as const;
    el.addEventListener("touchstart", onTouchStart, passive);
    el.addEventListener("touchmove", onTouchMove, passive);
    el.addEventListener("touchend", onTouchEnd, passive);
    el.addEventListener("touchcancel", onTouchEnd, passive);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", onPointerUp);
    el.addEventListener("pointercancel", onPointerUp);
    el.addEventListener("click", onClick, true);
    el.addEventListener("dragstart", onDragStart);
    el.addEventListener("focusin", onFocusIn);

    return () => {
      stop();
      narrow.removeEventListener("change", syncTab);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchmove", onTouchMove);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", onPointerUp);
      el.removeEventListener("pointercancel", onPointerUp);
      el.removeEventListener("click", onClick, true);
      el.removeEventListener("dragstart", onDragStart);
      el.removeEventListener("focusin", onFocusIn);
      el.style.transform = "";
    };
  }, []);

  return (
    <Tag ref={ref} className={`rail ${className}`}>
      {children}
    </Tag>
  );
}
