import type { Post } from "@/lib/post-rules";

/**
 * Independent read of Tradify's public SmartTools pages, checked 7 December 2026.
 * Does not claim Flow State has delivered a Tradify build.
 */
const post: Post = {
  slug: "tradify-ai-whats-still-manual",
  h1: "Tradify AI: what it does and what a trades office still does",
  metaTitle: "Tradify AI: what it does and what a trades office still does",
  description:
    "What Tradify AI does: SmartRead drafts a supplier bill from a photo, SmartWrite drafts the words, and you still check both. Last checked 7 December 2026.",
  card: "Tradify's own help pages: SmartRead and SmartWrite, what they draft, and what you still check before you save.",
  author: "ivan",
  published: "2026-12-07",
  quiz: true,
  intro:
    "Last checked: 7 December 2026. This is a plain read of Tradify's own help pages for a New Zealand trade business that already uses Tradify. It is not a Tradify brochure. Flow State has not published a Tradify client result, and this post does not invent one.",
  directAnswer:
    "Tradify's AI is SmartRead and SmartWrite, on the Plus plan. SmartRead turns a supplier invoice into a draft bill, and SmartWrite drafts the words on a quote or an email. You still check both. Flow State is for the admin outside that screen. These facts come from Tradify's own pages.",
  sections: [
    {
      q: "What does Tradify AI actually do?",
      a: [
        "Tradify calls the pair SmartTools. [The SmartTools page](https://www.tradifyhq.com/features/smarttools) says SmartRead captures a supplier invoice from a photo, and SmartWrite fixes spelling, changes tone, summarises, or writes a description from the line items already on a quote or invoice.",
        "[The SmartRead guide](https://help.tradifyhq.com/hc/en-us/articles/38204367222169-Use-SmartRead-to-Create-Bills-on-Tradify-Web), updated 24 November 2026, says you upload a PDF or a photo and Tradify creates a draft bill. You pick the supplier first. The lines arrive as miscellaneous items, even when a matching price-list item exists. To use the price-list price, you remove the miscellaneous line and add the price-list item yourself.",
        "[The description guide](https://help.tradifyhq.com/hc/en-us/articles/39975359476889-Use-SmartWrite-to-Write-your-Quote-Invoice-Description-for-you-on-Tradify-Web) says SmartWrite can write the quote or invoice description from two or more line items. You review it and choose Insert. [The writing guide](https://help.tradifyhq.com/hc/en-us/articles/39976197804697-Use-SmartWrite-to-Enhance-Your-Writing-on-Tradify-Web) adds spelling, format, summary, a longer version, and a professional, friendly or direct tone, including on an email.",
        "The [pricing page](https://www.tradifyhq.com/pricing) says SmartTools are on the Plus plan only, listed at $61 USD per user a month, and that the trial includes the features for 14 days. That is Tradify's price, not a Flow State price.",
      ],
    },
    {
      q: "What does a Tradify office still do by hand?",
      a: [
        "You still check the draft. Tradify's own disclaimer says the captured bill can disagree with the original, including extra adjustment lines, and that you should compare every line before you approve. The same warning applies to SmartWrite: review the text before you save.",
        "SmartRead always creates a new bill. It cannot add a scan to a bill that already exists. The guide says to attach that file as a note on the existing bill instead.",
        "It does not pull the price-list item in for you. The line is miscellaneous until someone swaps it.",
        "The pages checked do not describe SmartRead or SmartWrite reading a live inbox, a shared drive, or Xero. The file is one you upload, and the words are ones already on the Tradify screen. Whether Tradify can be connected to outside automations is a separate question, answered in [which job software you can automate](/blog/which-job-software-can-you-automate/).",
      ],
    },
    {
      q: "Where does a Flow State setup fit around Tradify?",
      a: [
        "Keep Tradify as the job record if it already runs the jobs. SmartRead and SmartWrite are for one bill or one piece of writing, with a person still checking the result.",
        "A connected setup is for the email, the files and the way the office runs, which those two tools do not describe. The comparison is on [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/). How that changes from a one-man band to a larger office is on [AI by business size](/ai-by-business-size/).",
        "Flow State is trained on a real electrical business that has been automating for five years. That business runs on Simpro, so it is not a Tradify example.",
        "The workbook and the automations PDF are free from Flow State, after a short quiz.",
      ],
    },
  ],
  inShort:
    "Tradify's AI drafts a supplier bill from a photo and the words on a quote or an email. Both sit on the Plus plan, and both still need a person to check them. Flow State is for the admin those tools do not see.",
  faq: [
    {
      q: "What is Tradify AI?",
      a: "Tradify's AI tools are SmartRead and SmartWrite, sold together as SmartTools on the Plus plan. SmartRead drafts a supplier bill from a PDF or a photo. SmartWrite drafts or tidies writing. Last checked 7 December 2026.",
    },
    {
      q: "Does SmartRead use my price list?",
      a: "Not on its own. Tradify says the imported lines are miscellaneous items even when a matching price-list item exists. To use the price-list price, remove that line and add the item from the price list.",
    },
    {
      q: "Does SmartWrite send the quote?",
      a: "No. You review the description and choose Insert. Tradify says the text can disagree with the tone you wanted, so check it before you save.",
    },
    {
      q: "How much is Tradify SmartTools?",
      a: "The pricing page says SmartTools are on the Plus plan only, at $61 USD per user a month, with a 14 day trial. That is Tradify's price, not a Flow State price.",
    },
  ],
  closing:
    "For how Tradify compares on connecting outside software, read [which job software you can automate](/blog/which-job-software-can-you-automate/).",
  figures: ["$61"],
  sources: [
    { label: "Tradify SmartTools, read 7 December 2026", href: "https://www.tradifyhq.com/features/smarttools" },
    { label: "SmartRead bills guide, updated 24 November 2026", href: "https://help.tradifyhq.com/hc/en-us/articles/38204367222169-Use-SmartRead-to-Create-Bills-on-Tradify-Web" },
    { label: "SmartWrite description guide", href: "https://help.tradifyhq.com/hc/en-us/articles/39975359476889-Use-SmartWrite-to-Write-your-Quote-Invoice-Description-for-you-on-Tradify-Web" },
    { label: "Tradify pricing, read 7 December 2026", href: "https://www.tradifyhq.com/pricing" },
  ],
  claims: [
    "SmartRead creates a draft bill from a PDF or photo; lines are miscellaneous even when a price-list item matches; it always creates a new bill and cannot add a scan to an existing bill; captured lines can disagree with the original, including adjustment lines; review before approving: Tradify help, updated 24 November 2026, read 7 December 2026",
    "SmartWrite writes a quote or invoice description from two or more line items, and you insert it after review; it can also fix spelling, format, summarise, elaborate and change tone, including on email; review before saving: Tradify help articles, read 7 December 2026",
    "$61 USD per user a month for Plus, SmartTools on Plus only, 14 day trial: tradifyhq.com/pricing, read 7 December 2026. Tradify's price, not Flow State's. Customer quotes on Tradify's marketing page are not repeated",
    "Five years, and that business runs on Simpro, not Tradify: src/app/about/page.tsx and src/app/simpro-automation/page.tsx. No Tradify client result is claimed",
    "Quiz link is FreeQuizLink via freeQuizHref. Workbook line: src/app/jordan-statham/page.tsx",
    "Byline: Ivan Barnett, Founder. Not an interview",
  ],
};

export default post;
