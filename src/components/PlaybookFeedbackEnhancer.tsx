"use client";

import { useEffect, useRef, useState } from "react";
import MorphButton, { type MorphState } from "./MorphButton";

/**
 * Submit button for PlaybookFeedback. With JS on it posts in the background
 * (Netlify's AJAX method) and confirms in place; on failure it falls back to
 * the native post, so the feedback is never lost. With JS off it is a plain
 * submit button.
 */
export default function PlaybookFeedbackEnhancer() {
  const [state, setState] = useState<MorphState>("idle");
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const form = box.current?.closest("form");
    if (!form) return;
    let busy = false;

    async function onSubmit(e: SubmitEvent) {
      if (!form) return;
      e.preventDefault();
      if (busy) return;
      busy = true;
      setState("sending");

      const body = new URLSearchParams();
      for (const [key, value] of new FormData(form)) {
        if (typeof value === "string") body.append(key, value);
      }

      try {
        const res = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: body.toString(),
        });
        if (!res.ok) throw new Error(String(res.status));
        setState("done");
        form.reset();
      } catch {
        form.submit();
      }
    }

    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return (
    <div ref={box} className="mt-5 flex">
      <MorphButton
        state={state}
        label="Send feedback"
        done={
          <strong className="block font-bold">Thanks, that&apos;s really useful.</strong>
        }
      />
    </div>
  );
}
