import type { Metadata } from "next";
import Script from "next/script";
import PlaybookFunnel from "./PlaybookFunnel";
import { ANSWERS_FORM, FORM_NAME, PATH, VIDEO_POSTER } from "./playbook";
import { answerFields, contactFields } from "./questions";

const title = "Free playbook for trades businesses | Flow State";
const description =
  "The Building Your Best Employee Playbook: a free workbook on setting up AI to take repeat admin off a New Zealand trades business, with a short video walkthrough.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  // Ad page. Keep it out of search, the same way /essentials/ and /live/ are.
  robots: { index: false, follow: false },
  alternates: { canonical: PATH },
  openGraph: { title, description, url: PATH, images: [{ url: VIDEO_POSTER }] },
};

/** Netlify Forms reads these at deploy so every field is kept. The page posts to them with fetch. */
function HiddenForm({ name, fields }: { name: string; fields: readonly string[] }) {
  return (
    <form name={name} method="POST" action={PATH} data-netlify="true" netlify-honeypot="bot-field" hidden aria-hidden="true">
      <input type="hidden" name="form-name" value={name} />
      <input type="hidden" name="bot-field" />
      {fields.map((f) => (
        <input key={f} type="hidden" name={f} />
      ))}
    </form>
  );
}

export default function Page() {
  return (
    <main id="main">
      <PlaybookFunnel />
      <HiddenForm name={FORM_NAME} fields={contactFields} />
      <HiddenForm name={ANSWERS_FORM} fields={answerFields} />
      <noscript>
        <p style={{ padding: "24px 16px", textAlign: "center" }}>
          <a href="https://calendly.com/ivan-flowstate/30min">Book a free 30-minute audit with Ivan</a>
        </p>
      </noscript>
      <Script src="/assets/quoting/analytics.js?v=2" strategy="afterInteractive" />
      <Script src="/assets/quoting/meta-click.js?v=1" strategy="afterInteractive" />
    </main>
  );
}
