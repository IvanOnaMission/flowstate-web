import type { Post } from "@/lib/post-rules";

/**
 * Read of the NZ Privacy Commissioner's generative AI page and the vendors' own docs, 14 December 2026.
 * Flow State lines are only claims already on the site.
 */
const post: Post = {
  slug: "chatgpt-privacy-act-nz-tradies",
  h1: "Is it safe to put a customer's details into ChatGPT?",
  metaTitle: "Is it safe to put a customer's details into ChatGPT?",
  description:
    "A plain NZ guide for trade businesses: what the Privacy Commissioner expects, what not to paste into ChatGPT, and which account settings to check first.",
  card: "What the Privacy Act expects before a trade business pastes a customer's details into ChatGPT, Claude or Copilot, and which settings to check.",
  author: "ivan",
  published: "2026-12-14",
  quiz: true,
  intro:
    "Last checked: 14 December 2026. This is a plain read for New Zealand trade business owners. It uses the Privacy Commissioner's own page on generative AI, plus the current docs from OpenAI, Anthropic and Microsoft. It is not legal advice.",
  directAnswer:
    "Not by default. The Privacy Commissioner says do not put personal or confidential information into a generative AI tool unless you have confirmed the provider does not keep it or pass it on. Flow State sets business accounts up in the owner's name, and a person still approves anything a customer would see.",
  sections: [
    {
      q: "What does the Privacy Act expect when a business uses ChatGPT?",
      a: [
        "The Privacy Act 2020 still applies. The [Privacy Commissioner's generative AI page](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/) says the Act is technology-neutral, so the same rules cover ChatGPT as cover paper files. The responsibility sits with the business, not with the tool.",
        "The same page says personal information can be in the prompt. The Commissioner expects an agency that is considering a generative AI tool to get senior approval, check the tool is necessary, do a privacy impact assessment, tell customers in plain language if the use will affect them, and have a person review the output before the business acts on it.",
        "Point 8 on that page is the one that answers the search: do not input personal or confidential information unless it has been explicitly confirmed that the provider does not retain it or disclose it. An alternative the Commissioner names is stripping the input of anything that would let someone work out who it is about. The longer [guidance on AI and the information privacy principles](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf) says personal information includes a name, an address, contact details, or a photograph of a person, if you can tell who it is about.",
      ],
    },
    {
      q: "What is fine to paste in, and what is not?",
      a: [
        "A general question is the safe end. How to word a quote follow-up, with no customer in it, does not identify anyone.",
        "These are not general questions. A customer name, a home address, a phone number, and a photo of a home are the kinds of detail the Commissioner's guidance treats as personal information. A site access code is confidential even when it is not a name. The Commissioner says not to put personal or confidential information in unless you have confirmed the provider will not keep it or pass it on.",
        "If you do need the tool to draft something about a real job, take the name, the address, the number and the code out first. Put them back yourself after a person has checked the draft.",
      ],
    },
    {
      q: "Which account settings actually change what happens to the data?",
      a: [
        "It depends which product, and the docs do not all say the same thing. This is what each company published, read on 14 December 2026.",
        {
          h3: "ChatGPT",
        },
        "[OpenAI's data controls](https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt) say that on personal workspaces, ChatGPT Free, Plus and Pro, sharing for model training is on by default. The control is called Improve the model for everyone, under Settings, then Data controls. Turning it off does not delete the chats. Temporary chats are not used to improve the models, and may be kept for up to 30 days for safety. The same page says OpenAI does not, by default, use content from ChatGPT Business, Enterprise, Edu, or ChatGPT for Healthcare to train its models. [OpenAI's enterprise privacy page](https://openai.com/enterprise-privacy/), updated 8 January 2026, says the same for business data, unless you explicitly opt in, and that API inputs and outputs after 1 March 2023 are not used for training unless you opt in. Deleted or unsaved ChatGPT Business conversations are removed within 30 days, unless the law or harm prevention requires longer. Admins can set how long data is kept.",
        {
          h3: "Claude",
        },
        "[Anthropic's privacy policy](https://www.anthropic.com/legal/privacy) says Anthropic may use inputs and outputs to train its models unless you opt out in account settings. That policy does not cover content Anthropic processes for customers of its business offerings, such as Enterprise accounts. Those sit under the customer agreement. This post does not state a retention period for Claude chat, because the policy page read today does not give one number for every plan.",
        {
          h3: "Microsoft Copilot",
        },
        "[Microsoft's page on Copilot privacy](https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy), updated 9 December 2026, says prompts, responses, and data accessed through Microsoft Graph are not used to train the foundation models used by Microsoft Copilot. Admins can set how long Copilot chat data is kept, through Microsoft Purview. That page is about Microsoft 365 Copilot, not a free personal chatbot.",
      ],
    },
    {
      q: "What should I check before connecting AI to job software?",
      a: [
        "Five checks, before the connection is switched on.",
        {
          list: [
            "Name what will be sent. A job record usually holds a name, an address and a phone number. That is personal information under the Commissioner's guidance.",
            "Read the provider's current page on training and retention for the exact plan you will pay for. Free and Business are not the same settings.",
            "Confirm whether that plan keeps prompts or discloses them. If you cannot confirm it, do not send the personal details. The Commissioner says so.",
            "Decide who reviews a draft before it is sent to a customer, or saved back into the job.",
            "Put the account in the business's name, not a staff member's personal login, so the business can see and close it.",
          ],
        },
        "How a connected setup differs from the AI inside one job app is on [built-in AI vs connected external AI](/built-in-ai-vs-connected-ai/). What happens when one person holds the logins is in [key person risk](/blog/key-person-risk-in-ai-automations/). The setup steps Flow State already publishes are on [services](/services/).",
      ],
    },
  ],
  inShort:
    "The Privacy Act applies to ChatGPT. Do not paste a customer's name, address, number, photo or a site code unless the provider has confirmed it will not keep or share that input. Business plans and free plans are not the same settings. Flow State puts the accounts in the owner's name, and a person still approves the draft.",
  faq: [
    {
      q: "Is ChatGPT safe for a business in NZ?",
      a: "The Privacy Commissioner does not give ChatGPT a pass. The Act applies, and personal or confidential information should not go in unless you have confirmed the provider will not retain or disclose it. A general question, with no customer in it, is a different case.",
    },
    {
      q: "Does the free version of ChatGPT train on what I type?",
      a: "OpenAI's data controls page says that on ChatGPT Free, Plus and Pro, sharing for model training is on by default. You can turn off Improve the model for everyone and keep the chat history. ChatGPT Business, Enterprise, Edu and ChatGPT for Healthcare are not used for training by default.",
    },
    {
      q: "Can I paste a customer's address to get a quote written?",
      a: "An address is personal information in the Commissioner's guidance. Take it out, get the draft, and put the address back yourself after you have checked the words.",
    },
    {
      q: "How does Flow State handle customer details in an automation?",
      a: "The site already says the accounts are set up in the owner's name, the business plans Flow State sets up do not train on your data by default, and anything a customer would see stays a draft until a person approves it. One-off automations are available. The scope and rate are agreed first.",
    },
  ],
  closing:
    "If you want that check done on the tools you already use, the [services page](/services/) is where Flow State describes the setup.",
  sources: [
    { label: "Privacy Commissioner: generative AI, 15 June 2023, read 14 December 2026", href: "https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/" },
    { label: "Privacy Commissioner: AI and the information privacy principles (PDF)", href: "https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf" },
    { label: "OpenAI: data controls in ChatGPT, read 14 December 2026", href: "https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt" },
    { label: "OpenAI: enterprise privacy, updated 8 January 2026", href: "https://openai.com/enterprise-privacy/" },
    { label: "Anthropic privacy policy, read 14 December 2026", href: "https://www.anthropic.com/legal/privacy" },
    { label: "Microsoft: privacy for Microsoft 365 Copilot, updated 9 December 2026", href: "https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy" },
  ],
  claims: [
    "Privacy Act applies to generative AI, technology-neutral, agency is responsible, senior approval, necessity, privacy impact assessment, plain-language notice, human review before acting, do not input personal or confidential information unless retention and disclosure are explicitly ruled out, stripping identifiers is the named alternative, complaints can be made: privacy.org.nz generative AI page dated 15 June 2023, read 14 December 2026",
    "Personal information includes a name, address, contact details or a photograph if you can tell who it is about: OPC PDF AI and the information privacy principles, read 14 December 2026. Site access codes are treated here as the confidential information the same generative AI page cautions against, not as a word the Commissioner listed",
    "ChatGPT Free, Plus and Pro: Improve the model for everyone is on by default and can be turned off without deleting chats; temporary chats are not used to improve models and may be kept up to 30 days for safety; Business, Enterprise, Edu and Healthcare content is not used for training by default: help.openai.com data controls FAQ, read 14 December 2026",
    "Business data not used for training unless you opt in; API after 1 March 2023 not used for training unless you opt in; ChatGPT Business deleted or unsaved chats removed within 30 days unless law or harm prevention requires longer; admins control retention: openai.com/enterprise-privacy, updated 8 January 2026",
    "Anthropic may use inputs and outputs to train models unless you opt out in account settings; the privacy policy does not apply to business offerings such as Enterprise, which are under customer agreements: anthropic.com/legal/privacy, read 14 December 2026. No Claude chat retention period is stated, because that page did not give one",
    "Microsoft 365 Copilot prompts, responses and Microsoft Graph data are not used to train foundation models; admins can set retention in Microsoft Purview: learn.microsoft.com Copilot privacy page, updated 9 December 2026. Not a claim about a free personal Copilot",
    "Flow State: accounts in the owner's name, business plans do not train on your data by default, customer-facing work stays a draft until approved, one-off automations are available: src/app/questions/page.tsx, src/app/services/page.tsx, src/app/built-in-ai-vs-connected-ai/page.tsx, src/app/ai-by-business-size/page.tsx",
    "Byline: Ivan Barnett, Founder. Not an interview. Quiz link uses freeQuizHref",
  ],
};

export default post;
