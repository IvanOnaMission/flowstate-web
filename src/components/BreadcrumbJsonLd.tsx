"use client";

import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

const labels: Record<string, string> = {
  "/about/": "About",
  "/services/": "Services",
  "/contact/": "Contact",
  "/workflow-diagnostic/": "Book a call",
  "/questions/": "Questions",
  "/blog/": "Blog",
  "/blog/chatgpt-privacy-act-nz-tradies/": "ChatGPT and the Privacy Act",
  "/blog/chatgpt-claude-or-copilot-for-tradies/": "ChatGPT, Claude or Copilot",
  "/blog/fergus-ai-whats-still-manual/": "Fergus AI",
  "/guides/": "Guides",
  "/case-studies/": "Case studies",
  "/ai-for-electricians/": "AI for NZ electricians",
  "/ai-for-tradies-nz/": "Pages for NZ tradies",
  "/ai-for-trades-businesses/": "AI for trades",
  "/ai-by-business-size/": "AI by business size",
  "/ai-for-sole-traders/": "One-man band",
  "/ai-for-a-first-admin-hire/": "First admin hire",
  "/ai-for-a-growing-office/": "Growing office",
  "/ai-for-five-plus-admin/": "5 or more admin staff",
  "/ai-for-ten-plus-admin/": "10 or more admin staff",
  "/ai-receptionist-for-tradies/": "Answering service",
  "/blog/simpro-ai-what-to-switch-on/": "Simpro AI",
  "/blog/servicem8-ai-whats-still-manual/": "ServiceM8 AI",
  "/blog/tradify-ai-whats-still-manual/": "Tradify AI",
  "/ai-automation-cost/": "AI automation cost",
  "/ai-consultant-for-trades-nz/": "AI consultant for NZ trades",
  "/ai-automation-auckland/": "AI automation in Auckland",
  "/ai-use-cases-for-trades/": "AI use cases for trades",
  "/built-in-ai-vs-connected-ai/": "Built-in AI vs connected AI",
  "/simpro-automation/": "Simpro automation",
  "/fergus-automation/": "Fergus automation",
  "/quote-and-lead-follow-up/": "Quote and lead follow-up",
  "/ai-quoting-for-electricians/": "AI quoting for electricians",
  "/jordan-statham/": "Jordan Statham",
  "/business-value-calculator/": "Business value calculator",
  "/case-studies/35-hours-a-week-back/": "35 hours a week back",
  "/case-studies/terry-admin-hours/": "Terry admin hours",
  "/case-studies/dry-electrical/": "Dry Electrical",
  "/case-studies/leck-electricals/": "Leck Electricals",
};

const keep: Record<string, string> = { ai: "AI", nz: "NZ", pdf: "PDF" };
const small = new Set(["a", "an", "and", "for", "in", "of", "or", "the", "to", "vs"]);

function labelFor(href: string, slug: string) {
  const known = labels[href];
  if (known) return known;
  return slug.split("-").map((word, i) => {
    const mapped = keep[word];
    if (mapped) return mapped;
    if (i > 0 && small.has(word)) return word;
    return word.charAt(0).toUpperCase() + word.slice(1);
  }).join(" ");
}

/** BreadcrumbList JSON-LD for every page except the homepage. No visible trail. */
export default function BreadcrumbJsonLd() {
  const pathname = usePathname() || "/";
  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  if (path === "/") return null;

  const crumbs = [{ name: "Home", item: `${site.url}/` }];
  let acc = "";
  for (const part of path.split("/").filter(Boolean)) {
    acc += `/${part}`;
    const href = `${acc}/`;
    crumbs.push({ name: labelFor(href, part), item: `${site.url}${href}` });
  }

  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: crumb.item,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
