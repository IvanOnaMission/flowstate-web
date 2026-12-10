"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import MorphButton, { type MorphState } from "./MorphButton";

/**
 * The contact form's submit button, and the JS layer on top of the plain
 * Netlify form in ContactForm (D64).
 *
 * With JS off this is just a submit button: the form posts natively and lands
 * on /contact/thanks/. With JS on, submit is intercepted and the form is
 * POSTed to "/" as application/x-www-form-urlencoded (Netlify's documented
 * AJAX method; the hidden form-name field rides along), the button crossfades
 * to a spinner straight away, and on a 2xx it grows into the confirmation in
 * place. Any non-2xx or network failure falls back to the native submit, so
 * the message is never lost and the person still reaches the thanks page.
 */
export default function ContactFormEnhancer() {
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
        // form.submit() skips this listener, so it posts natively to
        // /contact/thanks/ exactly as it would with JS off.
        form.submit();
      }
    }

    form.addEventListener("submit", onSubmit);
    return () => form.removeEventListener("submit", onSubmit);
  }, []);

  return (
    <div ref={box} className="mt-6 flex">
      <MorphButton
        state={state}
        label="Send it"
        done={
          <>
            <strong className="block font-bold">
              Got it. I&apos;ll be in touch.
            </strong>
            I&apos;ll come back to you the same day. If it&apos;s urgent,{" "}
            <a
              href={site.phoneHref}
              className="font-semibold underline underline-offset-4"
            >
              {site.phone}
            </a>{" "}
            is the fastest way to reach me. Have an example ready of work that gets held up.
          </>
        }
      />
    </div>
  );
}
