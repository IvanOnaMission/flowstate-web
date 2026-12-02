"use client";

import { useEffect, useRef, type ReactNode } from "react";
import IconSwap, { icons } from "./IconSwap";
import { useMorphFlip, useSettledIcon } from "./useMorph";

export type MorphState = "idle" | "sending" | "done" | "error";

/**
 * A submit button that grows into its own confirmation (D64).
 *
 * One element, the shell div, carries the visual pill the whole time. While
 * idle or sending it holds the real <button>; on success the same shell
 * expands (FLIP, useMorphFlip) into the confirmation panel and then pulses
 * once, so the eye never loses it. The icon crossfades arrow -> spinner ->
 * check with a blur. Focus moves to the panel so keyboard and screen-reader
 * users land on the confirmation, which is also a role="status" live region.
 *
 * Both labels sit stacked in one grid cell, so "Sending…" never changes the
 * button's width.
 *
 * The button is type="submit" inside the caller's <form>, so with JS off the
 * form still posts natively.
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
  const isDone = state === "done";
  const sending = state === "sending";
  const shell = useMorphFlip<HTMLDivElement>(isDone);

  const colours = tone === "sky" ? "bg-sky text-atlantic" : "bg-atlantic text-white";

  return (
    <>
      <div
        ref={shell}
        data-morph=""
        className={`${colours} ${
          isDone ? "w-full rounded-2xl pulse-ok [--pulse-delay:320ms]" : "rounded-full"
        } ${className}`}
      >
        {isDone ? (
          <DonePanel>{done}</DonePanel>
        ) : (
          <button
            type="submit"
            disabled={sending}
            aria-busy={sending}
            className="press inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[0.9rem] font-bold hover:brightness-112 disabled:cursor-wait"
          >
            <span className="grid">
              <span className={`[grid-area:1/1] ${sending ? "invisible" : ""}`}>{label}</span>
              <span className={`[grid-area:1/1] ${sending ? "" : "invisible"}`}>{sendingLabel}</span>
            </span>
            <IconSwap
              active={sending ? "spinner" : "arrow"}
              icons={{ arrow: icons.arrow, spinner: icons.spinner }}
            />
          </button>
        )}
      </div>
      {state === "error" && error ? (
        <p role="alert" className="mt-3 text-[0.9rem] text-ink">
          {error}
        </p>
      ) : null}
    </>
  );
}

function DonePanel({ children }: { children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const icon = useSettledIcon();
  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div
      ref={panel}
      tabIndex={-1}
      role="status"
      className="flex items-start gap-3 px-5 py-4 text-left text-[0.95rem] leading-relaxed outline-none"
    >
      <span className="mt-[3px]">
        <IconSwap active={icon} icons={{ spinner: icons.spinner, check: icons.check }} />
      </span>
      <span>{children}</span>
    </div>
  );
}
