import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/** Publicly accessible parked pages must be crawlable for noindex to be read. */
export const dynamic = "force-static";

const allowed = [
  "*",
  "Bingbot",
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: allowed.map((userAgent) => ({ userAgent, allow: "/" })),
    sitemap: `${site.url}/sitemap.xml`,
  };
}
