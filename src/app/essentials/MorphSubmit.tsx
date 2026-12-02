"use client";

import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import IconSwap, { icons } from "@/components/IconSwap";
import type { MorphState } from "@/components/MorphButton";
import styles from "./quiz.module.css";

/**
 * The funnel pages' main button (/essentials/, /pack/, /live/), built on the
 * same pattern as the site's MorphButton (D64) but in the quiz styles: the
 * arrow crossfades to a spinner with a blur the moment it's tapped, and on
 * success the button's own shell grows into the confirmation in place, pulses
 * once and takes focus as a role="status" panel. Under reduced motion there is
 * no grow or pulse; the same states and text still show and are announced.
 *
 * The shell carries the confirmation's background, so the grow is visible; the
 * text inside only moves (layout="position") and never stretches.
 * `buttonClass` and `doneClass` carry the page's look (duo.chunky, duo.done).
 */
export default function MorphSubmit({
  state,
  label,
  sendingLabel = "Sending…",
  done,
  type = "submit",
  onClick,
  wide = false,
  buttonClass = "",
  doneClass = "",
}: {
  state: MorphState;
  label: ReactNode;
  sendingLabel?: ReactNode;
  /** What happened, and what happens next. Never just "Saved". */
  done: ReactNode;
  type?: "submit" | "button";
  onClick?: () => void;
  wide?: boolean;
  buttonClass?: string;
  doneClass?: string;
}) {
  const reduce = useReducedMotion();
  const panel = useRef<HTMLDivElement>(null);
  const isDone = state === "done";

  useEffect(() => {
    if (isDone) panel.current?.focus({ preventScroll: true });
  }, [isDone]);

  return (
    <motion.div
      layout={!reduce}
      transition={{ type: "spring", stiffness: 420, damping: 34 }}
      style={{ borderRadius: 16 }}
      data-morph=""
      className={`${styles.morph} ${wide ? styles.wide : ""} ${isDone ? `${styles.morphDone} ${doneClass} pulse-ok` : ""}`}
    >
      {isDone ? (
        <motion.div
          ref={panel}
          tabIndex={-1}
          role="status"
          layout={!reduce ? "position" : false}
          className={styles.morphPanel}
        >
          <IconSwap active="check" icons={{ check: icons.check }} className={styles.morphIcon} />
          <span>{done}</span>
        </motion.div>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={state === "sending"}
          aria-busy={state === "sending"}
          className={`${styles.btn} ${styles.morphBtn} ${buttonClass}`}
        >
          <span>{state === "sending" ? sendingLabel : label}</span>
          <IconSwap
            active={state === "sending" ? "spinner" : "arrow"}
            icons={{ arrow: icons.arrow, spinner: icons.spinner }}
            className={styles.arrow}
          />
        </button>
      )}
    </motion.div>
  );
}
