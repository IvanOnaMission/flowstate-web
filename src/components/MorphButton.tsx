"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import IconSwap, { icons } from "./IconSwap";

export type MorphState = "idle" | "sending" | "done" | "error";

/**
 * A submit button that grows into its own confirmation (D64).
 *
 * One element, the motion.div shell, carries the visual pill the whole time.
 * While idle or sending it holds the real <button>; on success the same shell
 * expands (motion `layout`) into the confirmation panel and pulses once, so
 * the eye never loses it. The icon crossfades arrow -> spinner -> check with a
 * blur. Focus moves to the panel so keyboard and screen-reader users land on
 * the confirmation, which is also a role="status" live region.
 *
 * The button is type="submit" inside the caller's <form>, so with JS off the
 * form still posts natively; this component only renders after hydration
 * changes nothing about that.
 */
export default function MorphButton({
  state,
  label,
  sendingLabel = "Sending…",
  done,
  error,
  tone = "atlantic",
  className = "",
}: {
  state: MorphState;
  label: ReactNode;
  sendingLabel?: ReactNode;
  /** What the confirmation says: what happened and what happens next. */
  done: ReactNode;
  /** Shown under the button when state is "error". */
  error?: ReactNode;
  tone?: "atlantic" | "sky";
  className?: string;
}) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const isDone = state === "done";

  useEffect(() => {
    if (isDone) panel.current?.focus({ preventScroll: true });
  }, [isDone]);

  const colours =
    tone === "sky"
      ? "bg-sky text-atlantic"
      : "bg-atlantic text-white";

  return (
    <>
      <motion.div
        layout={!reduce}
        transition={{ type: "spring", stiffness: 420, damping: 34 }}
        style={{ borderRadius: isDone ? 16 : 999 }}
        className={`${colours} ${isDone ? "w-full pulse-ok [--pulse-delay:320ms]" : ""} ${className}`}
      >
        {isDone ? (
          <motion.div
            ref={panel}
            tabIndex={-1}
            role="status"
            layout={!reduce ? "position" : false}
            className="flex items-start gap-3 px-5 py-4 text-left text-[0.95rem] leading-relaxed outline-none"
          >
            <span className="mt-[3px]">
              <IconSwap active="check" icons={{ check: icons.check }} />
            </span>
            <span>{done}</span>
          </motion.div>
        ) : (
          <button
            type="submit"
            disabled={state === "sending"}
            aria-busy={state === "sending"}
            className="press inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[0.9rem] font-bold hover:brightness-112 disabled:cursor-wait"
          >
            <span>{state === "sending" ? sendingLabel : label}</span>
            <IconSwap
              active={state === "sending" ? "spinner" : "arrow"}
              icons={{ arrow: icons.arrow, spinner: icons.spinner }}
            />
          </button>
        )}
      </motion.div>
      {state === "error" && error ? (
        <p role="alert" className="mt-3 text-[0.9rem] text-ink">
          {error}
        </p>
      ) : null}
    </>
  );
}
