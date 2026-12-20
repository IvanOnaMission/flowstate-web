import type { Post } from "@/lib/post-rules";

/**
 * Independent read of OpenAI, Anthropic, Microsoft and the NZ Privacy Commissioner, 21 December 2026.
 * Flow State lines are only claims already on the site. No vendor prices or plan limits.
 */
const post: Post = {
  slug: "chatgpt-claude-or-copilot-for-tradies",
  h1: "ChatGPT, Claude or Copilot for a NZ trade business?",
  metaTitle: "ChatGPT, Claude or Copilot for a NZ trade business?",
  description:
    "Which AI fits a NZ trade office: ChatGPT, Claude or Copilot for quoting, email and job notes, plus Privacy Act checks before you paste customer details.",
  card: "Which of ChatGPT, Claude or Copilot fits a NZ trade office, task by task, and why a standalone chat is only the first step.",
  author: "ivan",
  published: "2026-12-21",
  quiz: true,
  intro:
    "Last checked: 21 December 2026. This is a plain comparison for New Zealand trade business owners. Product facts come from OpenAI, Anthropic and Microsoft pages linked below. It is not a ranking of models, and it is not legal advice.",
  directAnswer:
    "If your office runs on Microsoft 365 and wants help in Outlook, Word and Excel, Copilot is the easiest start. For drafting quotes, emails, SOPs and daily problem-solving, ChatGPT or Claude are stronger. Standalone chat is only step one, and Flow State connects it to job software, Xero, email and calendar.",
  sections: [
    {
      q: "Which AI should a NZ trade business start with?",
      a: [
        "Start with the tool that already sits where the work happens. If the office lives in Outlook, Word and Excel, Copilot is the easiest first step. If the daily job is drafting quotes, emails, SOPs and talking a problem through, ChatGPT or Claude are the stronger chat tools. Flow State works with any job management software. Fergus and Simpro are the ones it sees most often.",
        "[Microsoft's Copilot pages](https://support.microsoft.com/en-us/microsoft-365-copilot/how-copilot-chat-works-in-microsoft-365-apps) say Copilot Chat sits beside Outlook, and that Copilot in Word and Excel can draft, rewrite, summarise and work with the file you have open. What you can do depends on the Microsoft 365 licence. This post does not list those licence names as a buying guide, and it does not quote a price.",
        "[OpenAI's ChatGPT overview](https://openai.com/chatgpt/overview/) describes ChatGPT as a chat for everyday questions, drafting messages, and creating docs, spreadsheets and other files. [Anthropic's Claude page](https://www.anthropic.com/claude) describes handing Claude a task and getting a first draft back. Neither page is a trade quoting system.",
      ],
    },
    {
      q: "How do ChatGPT, Claude and Copilot compare for trade office work?",
      a: [
        "On the vendor pages checked on 21 December 2026, Copilot is the one built to sit inside Outlook, Word and Excel. ChatGPT and Claude are general chat tools: they draft from what you paste, upload or connect. None of the three pages describes a live read of Fergus, Simpro or Xero.",
        {
          table: {
            caption: "ChatGPT, Claude and Copilot across common NZ trade office tasks",
            headers: ["Office task", "ChatGPT", "Claude", "Copilot"],
            rows: [
              [
                "Quoting and proposals",
                "Drafts quote wording from notes, a price list or a file you give it. It does not see the job in Fergus or Simpro unless that detail is in the chat.",
                "Same job: a first draft you edit. Claude's plugin list, read the same day, does not include Fergus, Simpro or Xero.",
                "Can draft in Word from the document you have open. It does not see Fergus or Simpro unless that file is already in Microsoft 365.",
              ],
              [
                "Email and customer replies",
                "Drafts a reply from text you paste. OpenAI's overview names Gmail as a work app ChatGPT can connect to.",
                "Claude's Gmail plugin can draft replies, summarise threads and search the inbox.",
                "Copilot in Outlook can draft emails and summarise threads, from Microsoft's own Outlook pages.",
              ],
              [
                "Job notes and SOPs",
                "Turns rough notes into a draft SOP or a tidy job write-up, from what you paste or upload.",
                "Turns notes into a draft you can edit and put your name on.",
                "Copilot in Word can draft, rewrite and summarise the document you have open.",
              ],
              [
                "Fergus, Simpro and Xero",
                "The ChatGPT overview checked on 21 December 2026 does not list Fergus, Simpro or Xero. A connection is a separate build.",
                "The Claude plugins page checked the same day lists Gmail, Microsoft 365, Slack and others. It does not list Fergus, Simpro or Xero.",
                "Microsoft 365 Copilot is grounded in mail, files and calendar the user can already see. Those pages do not describe a Fergus, Simpro or Xero connection.",
              ],
              [
                "NZ Privacy Act",
                "Do not paste personal or confidential details unless you have confirmed the provider will not keep or pass them on. Free, Plus and Pro share for training by default. Business is not used for training by default.",
                "The same Commissioner rule applies. Anthropic may use inputs and outputs to train unless you opt out. Business offerings such as Enterprise sit under the customer agreement.",
                "The same Commissioner rule applies. Microsoft says Copilot prompts, responses and Microsoft Graph data are not used to train the foundation models.",
              ],
            ],
          },
        },
        "The longer Privacy Act read, including which settings to check, is in [Is it safe to put a customer's details into ChatGPT?](/blog/chatgpt-privacy-act-nz-tradies/). Running costs, without Flow State's own prices, are in [What does AI really cost a month to run in a small business?](/blog/what-ai-really-costs-a-month/).",
      ],
    },
    {
      q: "Can ChatGPT, Claude or Copilot see Fergus, Simpro or Xero?",
      a: [
        "Not from the vendor pages checked on 21 December 2026. A standalone chat sees what you paste, upload, or connect through a plugin the vendor actually lists. Fergus, Simpro and Xero were not on those lists.",
        "That is the gap. ChatGPT, Claude and a basic Copilot chat only know the job if someone copies the customer, the site and the notes into the prompt. Microsoft 365 Copilot can use mail, files and calendar the signed-in user can already see. That is still Microsoft 365, not the job record in Fergus or Simpro.",
        "Claude's [plugins page](https://claude.com/connectors) lists Gmail, Google Calendar, Microsoft 365, Slack and other tools. OpenAI's ChatGPT overview names Gmail and Slack as work apps. Neither page names Fergus, Simpro or Xero. If a later plugin appears, check that vendor page again before you rely on it.",
      ],
    },
    {
      q: "What does the Privacy Act mean when a trade business uses these tools?",
      a: [
        "The Privacy Act 2020 still applies. The [Privacy Commissioner's generative AI page](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/) says the Act is technology-neutral, and that a business should not put personal or confidential information into a generative AI tool unless it has confirmed the provider will not keep it or pass it on.",
        "A customer name, a home address, a phone number and a photo of a home are the kinds of detail that guidance treats as personal information. A site access code is confidential even when it is not a name. Take those details out, get the draft, and put them back yourself after a person has checked the words.",
        "[OpenAI's data controls](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) say that on ChatGPT Free, Plus and Pro, sharing for model training is on by default. ChatGPT Business, Enterprise, Edu and Healthcare are not used for training by default. [Anthropic's privacy policy](https://www.anthropic.com/legal/privacy) says Anthropic may use inputs and outputs to train its models unless you opt out, and that the policy does not cover business offerings such as Enterprise. [Microsoft's Copilot privacy page](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy) says prompts, responses and data accessed through Microsoft Graph are not used to train the foundation models used by Microsoft Copilot.",
        "The settings, the stripping step and the checks before a connection is switched on are written out in [the Privacy Act post](/blog/chatgpt-privacy-act-nz-tradies/).",
      ],
    },
    {
      q: "Why is standalone chat only step one?",
      a: [
        "Because a chat window only knows what you paste in, or what a listed plugin can reach. A connected setup is different. Flow State wires an AI brain into the job management software (Fergus, Simpro, or whatever you use), Xero, email and calendar, so the draft is written from the job, the price list and the customer record, not from a paragraph someone remembered to copy.",
        "The AI inside Fergus or Simpro only works inside that job software. The system Flow State sets up gives the AI the context of the whole business: the software you use, your emails, job management software, calendar, quoting platform and business knowledge. That difference is set out on [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/).",
        "Written messages and documents stay drafts the owner approves by default, until the owner switches a follow-up on to send by itself. Anything it can't price is marked CHECK instead of guessed. Flow State does do one-off automations. The path is a free 30-minute call, then a plan if it is a fit. The steps are on [services](/services/). Flow State is your AI partner for that connected setup, not a replacement for the chat tool you already like.",
      ],
    },
  ],
  inShort:
    "Copilot is the easiest start when the office already lives in Outlook, Word and Excel. ChatGPT or Claude are stronger for drafting quotes, emails and SOPs from what you paste in. None of the vendor pages checked on 21 December 2026 describes a live Fergus, Simpro or Xero connection. Flow State connects that chat to the job software, Xero, email and calendar, and a person still approves anything a customer would see.",
  faq: [
    {
      q: "What is the best AI for tradies in NZ?",
      a: "There isn't one winner for every office. Copilot is the easiest start if the work already lives in Outlook, Word and Excel. ChatGPT or Claude are stronger for drafting quotes, emails, SOPs and day-to-day problem-solving. Whichever you pick, a standalone chat is only step one.",
    },
    {
      q: "Is Copilot better than ChatGPT for a Microsoft 365 office?",
      a: "For help inside Outlook, Word and Excel, Copilot is the easier starting point, because Microsoft built it to sit in those apps. ChatGPT is the stronger general chat for drafting and problem-solving from what you paste in. The right pick depends on where the office already works.",
    },
    {
      q: "Can I connect ChatGPT or Claude to Fergus or Simpro?",
      a: "Not from the vendor pages checked on 21 December 2026. Those pages do not list Fergus, Simpro or Xero. Connecting job software, Xero, email and calendar is a separate build. Flow State works with any job management software. Fergus and Simpro are the ones it sees most often.",
    },
    {
      q: "Is it safe to paste a customer's details into ChatGPT, Claude or Copilot?",
      a: "Not by default. The Privacy Commissioner says do not put personal or confidential information into a generative AI tool unless you have confirmed the provider will not keep it or pass it on. The settings for each product are in the Privacy Act post linked above.",
    },
    {
      q: "Do I still need Flow State if I already use ChatGPT?",
      a: "ChatGPT can draft from what you paste. Flow State connects the AI to the job software, Xero, email and calendar, so it works from the business record. One-off automations are available. The scope is agreed first.",
    },
  ],
  closing:
    "If you want the chat tool you already use wired into the rest of the office, the [services page](/services/) is where Flow State describes the setup.",
  sources: [
    { label: "OpenAI: ChatGPT overview, read 21 December 2026", href: "https://openai.com/chatgpt/overview/" },
    { label: "OpenAI: data controls in ChatGPT, read 21 December 2026", href: "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt" },
    { label: "OpenAI: enterprise privacy, updated 8 January 2026", href: "https://openai.com/enterprise-privacy/" },
    { label: "Anthropic: Claude product page, read 21 December 2026", href: "https://www.anthropic.com/claude" },
    { label: "Anthropic: Claude plugins, read 21 December 2026", href: "https://claude.com/connectors" },
    { label: "Anthropic privacy policy, read 21 December 2026", href: "https://www.anthropic.com/legal/privacy" },
    { label: "Microsoft: how Copilot Chat works in Microsoft 365 apps, updated April 2026", href: "https://support.microsoft.com/en-us/microsoft-365-copilot/how-copilot-chat-works-in-microsoft-365-apps" },
    { label: "Microsoft: Copilot privacy, read 21 December 2026", href: "https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy" },
    { label: "Privacy Commissioner: generative AI, 15 June 2023, read 21 December 2026", href: "https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/" },
  ],
  claims: [
    "Copilot Chat sits beside Outlook; Copilot in Word and Excel can draft, rewrite, summarise and work with the open file; capabilities depend on the Microsoft 365 licence: Microsoft Support, How Copilot Chat works in Microsoft 365 apps, updated April 2026, read 21 December 2026. No licence price is stated",
    "ChatGPT is a chat for everyday questions, drafting messages, and creating docs and spreadsheets; overview names Gmail and Slack as work apps: openai.com/chatgpt/overview, read 21 December 2026. That page does not list Fergus, Simpro or Xero",
    "Claude: hand it a task and get a first draft; plugins page lists Gmail, Google Calendar, Microsoft 365, Slack and others, and does not list Fergus, Simpro or Xero: anthropic.com/claude and claude.com/connectors, read 21 December 2026",
    "Microsoft 365 Copilot can be grounded in mail, files and calendar the user can already see: learn.microsoft.com Copilot overview, read 21 December 2026. Those pages do not describe a Fergus, Simpro or Xero connection",
    "Privacy Act is technology-neutral; do not input personal or confidential information unless retention and disclosure are explicitly ruled out: privacy.org.nz generative AI page dated 15 June 2023, read 21 December 2026",
    "ChatGPT Free, Plus and Pro: Improve the model for everyone is on by default; Business, Enterprise, Edu and Healthcare content is not used for training by default: help.openai.com data controls, read 21 December 2026; openai.com/enterprise-privacy, updated 8 January 2026",
    "Anthropic may use inputs and outputs to train models unless you opt out; the privacy policy does not apply to business offerings such as Enterprise: anthropic.com/legal/privacy, read 21 December 2026",
    "Microsoft Copilot prompts, responses and Microsoft Graph data are not used to train foundation models: learn.microsoft.com Copilot privacy page, read 21 December 2026",
    "Flow State works with any job management software: D14, D25(j), src/app/questions/page.tsx. Fergus and Simpro most often: Monday 21 December 2026 work order",
    "Connected setup gives the AI the context of the whole business: D54(b). Drafts the owner approves by default; CHECK instead of guessed: D25(a), D25(b). One-off automations: existing site offer. 30-minute call: D25(p)",
    "Byline: Ivan Barnett, Founder. Not an interview. Quiz link uses freeQuizHref. No vendor prices or unverified plan limits",
  ],
};

export default post;
