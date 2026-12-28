import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { answerPages } from "@/lib/answers";
import { posts, postHref } from "@/lib/posts";
import { pageDates } from "@/lib/page-dates";

/**
 * Public pages, guides and blog posts.
 *
 * /workflow-diagnostic/ is a hand-written page under public/ but it explains the current offer, so
 * it is listed. /ai-makeover/ (public/ai-makeover/) is the Meta ad's landing page and stays indexable
 * (Johan, 10 Dec), so it is listed too. The other parked pages under public/ are deliberately absent: /private/p/* are
 * unlisted offer links that exist to be emailed, and /audit* is parked
 * pending a rewrite. /playbook/ is the workbook player (noindex, for readers of the workbook).
 * /playbook/cybersecurity/ is the checklist (noindex). Do not add either.
 * Listing any of these would advertise pages we don't want found.
 */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [...new Set([
    "",
    "/services/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/ai-for-electricians/",
    "/ai-quoting-for-electricians/",
    "/built-in-ai-vs-connected-ai/",
    "/ai-use-cases-for-trades/",
    "/ai-for-tradies-nz/",
    "/ai-for-trades-businesses/",
    "/ai-by-business-size/",
    "/ai-for-sole-traders/",
    "/ai-for-a-first-admin-hire/",
    "/ai-for-a-growing-office/",
    "/ai-for-five-plus-admin/",
    "/ai-for-ten-plus-admin/",
    "/ai-receptionist-for-tradies/",
    "/ai-consultant-for-trades-nz/",
    "/workflow-diagnostic/",
    "/ai-makeover/",
    "/guides/",
    "/guides/best-ai-tools-for-nz-electricians/",
    "/guides/ai-quoting-for-electricians/",
    "/guides/where-to-start-with-ai/",
    "/guides/job-software-or-custom-ai/",
    "/guides/ai-industrial-electrical-business/",
    "/blog/",
    "/questions/",
    "/jordan-statham/",
    "/case-studies/",
    "/case-studies/35-hours-a-week-back/",
    "/case-studies/terry-admin-hours/",
    "/case-studies/dry-electrical/",
    "/case-studies/leck-electricals/",
    "/business-value-calculator/",
    ...answerPages.map((p) => p.href),
    ...posts.map((p) => postHref(p)),
  ])];
  return pages.map((path) => {
    // A post carries its own dates, so it gets a lastmod even when page-dates.ts has no row for it.
    const post = posts.find((p) => postHref(p) === path);
    const modified = pageDates[path === "" ? "/" : path]?.modified ?? post?.updated ?? post?.published;
    return {
      url: `${site.url}${path || "/"}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      ...(modified ? { lastModified: modified } : {}),
    };
  });
}
