import { site } from "@/lib/site";

/**
 * After an enquiry: what happens next, so people turn up to the call ready.
 * Wording comes from the booking page (public/workflow-diagnostic/index.html):
 * its "Bring an example" line and its "What happens after the call?" answer.
 */
const steps = [
  "Ivan comes back to you the same day, by email or phone.",
  `If a call makes sense, it's ${site.callMinutes} minutes with Ivan. Bring an example of work that gets held up: a quote that took too long, an enquiry that slipped through, something you keep chasing yourself.`,
  "If it's a fit, you and Flow State build an implementation plan together and agree the scope before any build starts.",
];

export default function WhatHappensNext() {
  return (
    <section aria-labelledby="next-steps" className="mt-10 max-w-measure">
      <h2 id="next-steps" className="text-xl font-bold text-ink">What happens next</h2>
      <ol className="mt-4 list-decimal space-y-3 pl-5 text-[1.0625rem] leading-relaxed text-mute">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
