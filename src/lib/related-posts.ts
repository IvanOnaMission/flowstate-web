/**
 * Which posts each post points to under "More from the blog": three on the same subject. The
 * fourth link is always the newest post not already shown (relatedSlugs below).
 *
 * Until January 2027 every post showed the four newest, so four posts got nearly all the links
 * and the older ones almost none. scripts/related-posts.test.mjs keeps every post in this list
 * with at least three others pointing to it.
 *
 * Keep this file free of imports: the test runs it with plain Node, which can't resolve "@/...".
 */
export const relatedBySubject: Readonly<Record<string, readonly [string, string, string]>> = {
  "ai-receptionist-for-tradies": ["ai-receptionist-when-it-gets-it-wrong", "ai-running-a-trade-business-office", "when-automations-break-silently"],
  "ai-receptionist-when-it-gets-it-wrong": ["ai-receptionist-for-tradies", "when-automations-break-silently", "is-ai-worth-it-for-trades"],
  "ai-electrical-certificates-and-trade-paperwork": ["safety-records-database-your-team-can-search", "ai-running-a-trade-business-office", "ai-receptionist-when-it-gets-it-wrong"],
  "ai-running-a-trade-business-office": ["ai-receptionist-for-tradies", "ai-electrical-certificates-and-trade-paperwork", "safety-records-database-your-team-can-search"],
  "fergus-ai-whats-still-manual": ["tradify-ai-whats-still-manual", "simpro-ai-what-to-switch-on", "simpro-lightning-built-in-or-connected"],
  "getting-your-trade-team-on-top-of-ai": ["learn-ai-with-no-coding-background", "is-ai-worth-it-for-trades", "keep-your-data-safe-while-using-ai"],
  "is-ai-worth-it-for-trades": ["what-ai-really-costs-a-month", "ai-running-a-trade-business-office", "getting-your-trade-team-on-top-of-ai"],
  "keep-your-data-safe-while-using-ai": ["key-person-risk-in-ai-automations", "safety-records-database-your-team-can-search", "ai-electrical-certificates-and-trade-paperwork"],
  "key-person-risk-in-ai-automations": ["when-automations-break-silently", "keep-your-data-safe-while-using-ai", "learn-ai-with-no-coding-background"],
  "learn-ai-with-no-coding-background": ["what-ai-really-costs-a-month", "getting-your-trade-team-on-top-of-ai", "key-person-risk-in-ai-automations"],
  "safety-records-database-your-team-can-search": ["ai-electrical-certificates-and-trade-paperwork", "keep-your-data-safe-while-using-ai", "getting-your-trade-team-on-top-of-ai"],
  "servicem8-ai-whats-still-manual": ["simpro-ai-what-to-switch-on", "tradify-ai-whats-still-manual", "fergus-ai-whats-still-manual"],
  "simpro-ai-what-to-switch-on": ["simpro-lightning-built-in-or-connected", "which-job-software-can-you-automate", "servicem8-ai-whats-still-manual"],
  "simpro-lightning-built-in-or-connected": ["simpro-ai-what-to-switch-on", "which-job-software-can-you-automate", "fergus-ai-whats-still-manual"],
  "tradify-ai-whats-still-manual": ["servicem8-ai-whats-still-manual", "which-job-software-can-you-automate", "fergus-ai-whats-still-manual"],
  "what-ai-really-costs-a-month": ["is-ai-worth-it-for-trades", "learn-ai-with-no-coding-background", "ai-receptionist-for-tradies"],
  "when-automations-break-silently": ["key-person-risk-in-ai-automations", "ai-receptionist-when-it-gets-it-wrong", "what-ai-really-costs-a-month"],
  "which-job-software-can-you-automate": ["simpro-lightning-built-in-or-connected", "tradify-ai-whats-still-manual", "servicem8-ai-whats-still-manual"],
};

/** Four slugs for one post: three by subject, then the newest. A post with no entry gets the four newest. */
export function relatedSlugs(slug: string, newestFirst: readonly string[]): string[] {
  const wanted = [...(relatedBySubject[slug] ?? []), ...newestFirst];
  return [...new Set(wanted)].filter((s) => s !== slug && newestFirst.includes(s)).slice(0, 4);
}
