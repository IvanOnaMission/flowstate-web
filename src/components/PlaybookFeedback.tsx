import { lessonPath, type PlaybookLesson } from "@/content/playbook";
import PlaybookFeedbackEnhancer from "./PlaybookFeedbackEnhancer";

/**
 * Feedback box under each workbook lesson: what people liked, what they'd
 * change, what they'd like added. A plain Netlify form (like ContactForm), so
 * it must stay server-rendered for Netlify's build-time parser to find it.
 * submission-created.mjs ignores this form; it lands in Netlify Forms only.
 * The hidden `lesson` field says which lesson it came from.
 */
export default function PlaybookFeedback({ lesson }: { lesson: PlaybookLesson }) {
  const field =
    "min-h-11 w-full rounded-lg border border-hair bg-white px-4 py-3 text-[1rem] text-ink placeholder:text-mute/70 focus:border-atlantic focus:outline-none";
  const lessonName = lesson.kind === "intro" ? lesson.title : `${lesson.kicker}: ${lesson.title}`;

  return (
    <form
      id="feedback"
      name="playbook-feedback"
      method="POST"
      action={`${lessonPath(lesson.slug)}?feedback=sent`}
      data-netlify="true"
      netlify-honeypot="bot-field"
      className="mt-14 max-w-[36rem] border-t border-hair pt-8"
    >
      <input type="hidden" name="form-name" value="playbook-feedback" />
      <input type="hidden" name="lesson" value={lessonName} />
      <p className="hidden">
        <label>
          Leave this empty if you&apos;re human: <input name="bot-field" />
        </label>
      </p>

      <h2 className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-ink">Tell me what you think</h2>
      <p className="mt-2 text-[1rem] leading-relaxed text-mute">
        What you liked, what you didn&apos;t, what you&apos;d like added. It all helps me make the workbook better.
      </p>

      <label htmlFor="feedback-message" className="sr-only">
        Your feedback
      </label>
      <textarea
        id="feedback-message"
        name="message"
        rows={4}
        required
        placeholder="What worked, what didn't, what you'd add..."
        className={`${field} mt-5 resize-y`}
      />

      <label htmlFor="feedback-email" className="mb-2 mt-4 block text-base font-semibold text-ink">
        Email <span className="font-normal text-mute">(optional, if you&apos;d like a reply)</span>
      </label>
      <input id="feedback-email" name="email" type="email" autoComplete="email" className={field} />

      <PlaybookFeedbackEnhancer />
    </form>
  );
}
