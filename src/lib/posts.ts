import { assertPosts, type Post } from "@/lib/post-rules";
import gettingYourTradeTeamOnTopOfAi from "@/content/posts/getting-your-trade-team-on-top-of-ai";
import safetyRecordsDatabaseYourTeamCanSearch from "@/content/posts/safety-records-database-your-team-can-search";
import keepYourDataSafeWhileUsingAi from "@/content/posts/keep-your-data-safe-while-using-ai";
import simproLightningBuiltInOrConnected from "@/content/posts/simpro-lightning-built-in-or-connected";
import aiRunningATradeBusinessOffice from "@/content/posts/ai-running-a-trade-business-office";
import aiReceptionistWhenItGetsItWrong from "@/content/posts/ai-receptionist-when-it-gets-it-wrong";
import whatAiReallyCostsAMonth from "@/content/posts/what-ai-really-costs-a-month";
import learnAiWithNoCodingBackground from "@/content/posts/learn-ai-with-no-coding-background";
import tradifyAiWhatsStillManual from "@/content/posts/tradify-ai-whats-still-manual";
import servicem8AiWhatsStillManual from "@/content/posts/servicem8-ai-whats-still-manual";
import simproAiWhatToSwitchOn from "@/content/posts/simpro-ai-what-to-switch-on";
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
 * src/content/posts/<slug>.ts, import it here, at the top, and add it to related-posts.ts.
 */
export const posts: readonly Post[] = [gettingYourTradeTeamOnTopOfAi, safetyRecordsDatabaseYourTeamCanSearch, aiRunningATradeBusinessOffice, keepYourDataSafeWhileUsingAi, simproLightningBuiltInOrConnected, aiReceptionistWhenItGetsItWrong, whatAiReallyCostsAMonth, learnAiWithNoCodingBackground, tradifyAiWhatsStillManual, servicem8AiWhatsStillManual, simproAiWhatToSwitchOn, fergusAiWhatsStillManual, whenAutomationsBreakSilently, isAiWorthItForATradeBusiness, whichJobSoftwareCanYouAutomate, aiElectricalCertificatesAndTradePaperwork, keyPersonRiskInAiAutomations, aiReceptionistForTradies];

/** The one place a post's URL is built. A post with its own path does not also live under /blog/. */
export const postPath = (slug: string) => `/blog/${slug}/`;
export const postHref = (post: Pick<Post, "slug" | "path">) => post.path ?? postPath(post.slug);

assertPosts(posts);
