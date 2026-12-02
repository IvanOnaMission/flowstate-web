"use client";

import { useEffect, useRef, type ReactNode } from "react";
import IconSwap, { icons } from "@/components/IconSwap";
import type { MorphState } from "@/components/MorphButton";
import { useMorphFlip, useSettledIcon } from "@/components/useMorph";
import styles from "./quiz.module.css";

/**
 * The funnel pages' main button (/essentials/, /pack/, /live/), built on the
 * same pattern as the site's MorphButton (D64) but in the quiz styles: the
 * arrow crossfades to a spinner with a blur the moment it's tapped, and on
 * success the button's own shell grows into the confirmation in place (FLIP,
 * useMorphFlip), pulses once and takes focus as a role="status" panel. Under
 * reduced motion there is no grow or pulse; the same states and text still
 * show and are announced. Both labels share one grid cell, so "Sending…"
 * never changes the button's width.
 *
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
  const isDone = state === "done";
  const sending = state === "sending";
  const shell = useMorphFlip<HTMLDivElement>(isDone);

  return (
    <div
      ref={shell}
      data-morph=""
      className={`${styles.morph} ${wide ? styles.wide : ""} ${isDone ? `${styles.morphDone} ${doneClass} pulse-ok` : ""}`}
    >
      {isDone ? (
        <DonePanel>{done}</DonePanel>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={sending}
          aria-busy={sending}
          className={`${styles.btn} ${styles.morphBtn} ${buttonClass}`}
        >
          <span style={{ display: "grid" }}>
            <span style={{ gridArea: "1 / 1", visibility: sending ? "hidden" : undefined }}>{label}</span>
            <span style={{ gridArea: "1 / 1", visibility: sending ? undefined : "hidden" }}>{sendingLabel}</span>
          </span>
          <IconSwap
            active={sending ? "spinner" : "arrow"}
            icons={{ arrow: icons.arrow, spinner: icons.spinner }}
            className={styles.arrow}
          />
        </button>
      )}
    </div>
  );
}

function DonePanel({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const icon = useSettledIcon();
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div ref={panel} tabIndex={-1} role="status" className={styles.morphPanel}>
      <IconSwap
        active={icon}
        icons={{ spinner: icons.spinner, check: icons.check }}
        className={styles.morphIcon}
      />
      <span>{children}</span>
    </div>
  );
}
