/**
 * The answer pages built from Ivan's answers batch 1 (docs/content/answers-batch-1.md).
 * One list, used by the answer pages' "More answers" links, the footer and the sitemap,
 * so a new page only needs adding here (the home page links a hand-picked few).
 *
 * Every claim on these pages needs a source in docs/decisions.md (D06, D12, D14, D15,
 * D24, D25, plus D13 "10+ clients" / "five years", D39 own accounts). Do not add: that
 * Flow State doesn't sell an AI receptionist (D16), any hosting region (D40), Q16 package
 * terms or "first month" checks (off until Ivan says they're set, D50), any percentage.
 * The training-on-data line only as D51 words it.
 */
export const answerPages = [
  { href: "/ai-automation-cost/", label: "What AI automation costs" },
  { href: "/simpro-automation/", label: "Simpro automation" },
  { href: "/fergus-automation/", label: "Fergus automation" },
  { href: "/quote-and-lead-follow-up/", label: "Quote and lead follow-up" },
  { href: "/guides/ai-for-builders-nz/", label: "AI for NZ builders" },
  { href: "/ai-automation-auckland/", label: "AI automation in Auckland" },
] as const;

/** First published date for the answer pages. */
export const answersPublished = "2026-11-25";
