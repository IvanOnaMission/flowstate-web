import { assertPosts, type Post } from "@/lib/post-rules";
import fergusAiWhatsStillManual from "@/content/posts/fergus-ai-whats-still-manual";
import whenAutomationsBreakSilently from "@/content/posts/when-automations-break-silently";
import isAiWorthItForATradeBusiness from "@/content/posts/is-ai-worth-it-for-trades";
import whichJobSoftwareCanYouAutomate from "@/content/posts/which-job-software-can-you-automate";
import aiElectricalCertificatesAndTradePaperwork from "@/content/posts/ai-electrical-certificates-and-trade-paperwork";
import aiReceptionistForTradies from "@/content/posts/ai-receptionist-for-tradies";
import keyPersonRiskInAiAutomations from "@/content/posts/key-person-risk-in-ai-automations";

/**
 * Every blog post, newest first. One list drives the /blog/ index, the /blog/<slug>/ pages
 * (src/app/blog/[slug]/page.tsx), each post's "More from the blog" links and the sitemap,
 * so a new post is never an orphan.
 *
 * To add a post, follow docs/sops/blog-posts.md (or run /seo-draft): write
 * src/content/posts/<slug>.ts and import it here, at the top.
 */
export const posts: readonly Post[] = [fergusAiWhatsStillManual, whenAutomationsBreakSilently, isAiWorthItForATradeBusiness, whichJobSoftwareCanYouAutomate, aiElectricalCertificatesAndTradePaperwork, keyPersonRiskInAiAutomations, aiReceptionistForTradies];

/** The one place a post's URL is built. */
export const postPath = (slug: string) => `/blog/${slug}/`;

assertPosts(posts);
