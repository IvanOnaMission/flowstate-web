import type { Post } from "@/lib/post-rules";

/**
 * Jordan's post, built from his upload file (docs/interviews/keep-your-data-safe-while-using-ai-answers-jordan.md).
 * Approved by Jordan on 2026-12-19 for the 2026-12-21 Weekly release. Flow State lines rest on Jordan as co-founder (D48); other organisations' prices and figures on D45. No hero photo yet.
 */
const post: Post = {
  slug: "keep-your-data-safe-while-using-ai",
  h1: "How do I keep my data and my company safe while using AI?",
  metaTitle: "How to Keep Your Data and Company Safe While Using AI",
  description: "Jordan Statham on keeping your data and company safe while using AI: what to do about hacking and data loss, and when a local setup from Flow State fits.",
  card: "Fear of hacking and data loss shouldn't keep a trade business out of AI: how to cut the risk, when a local model makes sense, and who should be in charge.",
  author: "jordan",
  published: "2026-12-21",
  updated: "2027-01-04",
  intro: "If you run a trade business, the fear of being hacked or losing client data is a fair one. It still can't be the reason you stay out of AI. Here is how I'd protect a business, and what to do if client data is your biggest worry.",
  directAnswer: "Fear of hacking and data loss must not stop you using AI. Learn what protects you, then cut the risk with backups, guardrails, strong logins and updates. If client data is the worry, Flow State can run AI on your own hardware.",
  sections: [
    {
      q: "Are you worried about the security?",
      a: [
        "Worry is reasonable, but it can't be a barrier. You can't let your worries about hacking and data loss stop you using this technology.",
        "The answer is to do the work of learning what you need to stay protected. Then cut the risk as far as you can, with every safety measure, backup and guardrail you can put in place. A guardrail is a check built into the system that stops the AI doing something it shouldn't. Flow State's advice is to get as close to fully protected as you can, because nobody can remove the risk completely.",
        "It helps to know where the danger really sits. New Zealand's National Cyber Security Centre (NCSC) [responded to 1,164 incidents in the first quarter of 2026](https://www.ncsc.govt.nz/news/quarter-one-sees-significant-cyber-incidents/). Phishing and credential harvesting, which means tricking someone into handing over a login, was the most common type, with 437 incidents. A stolen staff login works whether or not AI is involved, so your people's habits count as much as your software.",
        "Flow State's starting list comes from the New Zealand government's advice:",
        {
          list: [
            "Keep your backups somewhere that isn't your own server, and ideally offline. That is the advice on the government's [Own Your Online](https://www.ownyouronline.govt.nz/business/get-protected/top-online-security-tips-for-your-business) small business page.",
            "Install software updates as soon as they're available (same page).",
            "Have a person check what the AI is about to do before it acts. The Privacy Commissioner's [expectations for generative AI](https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/) say to \"ensure human review prior to acting\".",
            "Do a privacy impact assessment before you start, which is a written check of the privacy risks (same Privacy Commissioner page).",
          ],
        },
      ],
    },
    {
      q: "Can I run AI privately on my own computer instead of sending client data to ChatGPT?",
      a: [
        "Yes. If client data is a big worry, buy the hardware and Flow State can set up a local model for you. Local means it runs on your own equipment, not on someone else's servers.",
        "The setup does two jobs. It hosts your data, with an encrypted backup. And it processes that data with an open-weight model running on AI hardware. An open-weight model is one whose files you can download and run yourself, unlike Claude, which runs only on Anthropic's servers or a cloud partner's.",
        "What you get is simple. When it is set up properly, your client data is never sent to an AI company. Nobody there can see it, keep it or train on it, because they never receive it. The Privacy Commissioner's own [guidance on AI](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf) says: \"This may be a reason to prefer AI tools that you can run offline, without sharing back data, or AI tools where the contractual terms stop the provider from using input data for training.\"",
        "It is expensive. The cheapest setup Flow State's research found that genuinely does the job is an Apple Mac Studio with the M5 Ultra chip and 512 GB of memory, running an open-weight model called DeepSeek V4.1 Flash, which is free to use commercially. Apple's US price for that Mac is US$22,299, in US dollars, as [reported by TechRepublic on 30 October 2026](https://www.techrepublic.com/article/news-apple-mac-studio-512gb-ram-price-specs/). Flow State could not find a published New Zealand price for it. Apple's base Mac Studio is [NZ$11,499 in New Zealand](https://www.apple.com/nz/shop/buy-mac/mac-studio) and US$5,499 in the US. Applying that same gap, the 512 GB model comes to about NZ$46,600 including GST. That is our own estimate, not a quote. Apple's New Zealand prices include GST.",
        "Anything cheaper that Flow State looked at runs models that score well below Claude Sonnet's standard setting.",
      ],
    },
    {
      q: "Is local AI safe for sensitive client data in New Zealand?",
      a: [
        "It is safer in one important way, and it still isn't safe on its own. When it is set up properly, your client data is never sent to an AI company. It still needs the same protection as any server in your office: strong logins, encryption, offline backups and regular updates.",
        "Flow State won't promise that no data ever leaves the building, because a local setup doesn't fix these:",
        {
          list: [
            "People and phishing. A stolen staff login reaches a local AI machine as easily as a cloud one.",
            "Backups. A backup kept in the same building burns with it. A sound plan usually means an encrypted copy kept somewhere else, so one copy does leave the building. That is good practice.",
            "The machine's internet connection. It needs updates and model downloads, and usually web access for its tools. Hidden instructions in a document or web page can trick a model. That is called prompt injection.",
            "Cloud switches. [Ollama](https://ollama.com/library/deepseek-v4.1-flash) is a widely used app for running models locally. On 19 December 2026, three of the five versions of DeepSeek V4.1 Flash it offered were cloud versions. Pick the wrong one and your data leaves.",
            "Theft. A Mac Studio is a small box. Without disk encryption and a locked room, stealing it steals the data.",
            "Updates. A local AI machine is one more machine to keep patched.",
          ],
        },
        "New Zealand's privacy law applies to a local box exactly as it does to any other system. [Information privacy principle 5](https://www.privacy.org.nz/privacy-principles/5/) says an agency holding personal information must protect it \"by such security safeguards as are reasonable in the circumstances to take\" against loss, against access, use, modification or disclosure it hasn't authorised, and against other misuse. This is general information, not legal advice.",
      ],
    },
    {
      q: "Is local AI worth it?",
      a: [
        "If client data is a big issue, Flow State thinks yes. It is the route that keeps your data away from AI companies. Be clear about what you are buying.",
        "How good it is. The best open model that fits on a single high-end desktop, DeepSeek V4.1 Flash, roughly matches Claude Sonnet 5.5 at its standard setting (the default) on independent tests, but only when it runs at its own maximum effort. On Artificial Analysis's Intelligence Index (version 5.1.1, December 2026), [DeepSeek V4.1 Flash scored 40](https://artificialanalysis.ai/models/deepseek-v4-1-flash) at its maximum effort setting, about the same as [Sonnet 5.5](https://artificialanalysis.ai/models/claude-sonnet-5-5) at its standard setting, which scored 38. Sonnet 5.5 at full effort scored 52, so Claude at full power is still ahead on the hardest problems. Those scores come from the makers' own full-size copies. A desktop runs a shrunk copy, which is probably a little worse. Its weak spot matters for client work: on the same group's test of not making things up, DeepSeek V4.1 Flash scored -1 against Sonnet 5.5's 30, both at maximum effort, so its answers need checking.",
        "How fast it is. It answers more slowly. On a Mac Studio the model writes at about a third to a half of Sonnet's speed, and it suits one or two people at a time. Reaching that score means running at maximum effort, which on a Mac Studio is an estimated three to four minutes for a fully reasoned answer, against about a minute for Sonnet at its standard setting. Those times are our own estimate from measured speeds.",
        "Heavy data work. Set up with a database and a safe place to run calculations, a local model can sort, search and analyse your business data. The model plans the work and ordinary code does the maths. Pasting a spreadsheet into any model, local or cloud, isn't enough. In one March 2026 test, [FinSheet-Bench](https://arxiv.org/abs/2603.07316), ten top cloud models averaged just 48.6% accuracy on the largest financial spreadsheet. Set up that way, a local model from Flow State can organise your databases and your unstructured data, such as emails and documents.",
      ],
    },
    {
      q: "Who should own AI governance in a business with no compliance team?",
      a: [
        "Governance means who decides how AI is used and checks the rules are followed. The usual advice is to make one person in charge of it. Flow State recommends one of two routes, and the size of your office decides which.",
        {
          list: [
            "Outsource to experts. It is the easiest and most reliable route, and for small to medium-sized companies it costs less. The ongoing automations work needs a retainer from Flow State, which is typically lower cost than a full-time employee.",
            "Use an in-house key person. This starts to make economic sense for larger companies, those with the equivalent of 15 or more full-time office staff. Get them fully trained on AI and on the security side. Flow State can set up the initial systems. Training your staff to run and use them isn't part of Flow State's standard offer, but it can be added case by case.",
          ],
        },
        "A full-time person with deep AI knowledge can speed up everyone's job drastically, and can do augmented work in any area of the company. They are very valuable, provided they are well trained and have a clear objective of what the person asking is trying to achieve.",
      ],
    },
    {
      q: "What skills does a staff member need to look after our automations?",
      a: [
        "They need to be quite technical, definitely intelligent, analytic and a problem solver by nature. Flow State's advice is to test for that before they start, with puzzle-solving tests. Then ask:",
        {
          list: [
            "Did they enjoy solving the puzzles, even under pressure or a time limit?",
            "How well did they use logic to solve them?",
          ],
        },
        "Even basic IQ testing gives a basic indication of problem-solving ability. Then train them on AI and on the security side, and give them a clear objective for each job.",
      ],
    },
  ],
  inShort: "Don't let fear of hacking or data loss keep you out of AI. Flow State's advice is to learn what protects you and cut the risk as far as you can, with every backup, guardrail and safety measure. If client data is your biggest worry, a local model keeps it away from AI companies, at a real cost and with real limits. Put someone in charge, whether that is an outside expert or a well-trained person in-house.",
  faq: [
    {
      q: "Can we use overseas AI tools with customer data?",
      a: "Often yes, but you stay responsible. [The Privacy Commissioner says](https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf) using offshore providers to store or process your data \"is not treated as a disclosure under IPP12, so long as they are not using that information for their own purposes\". [Your organisation remains fully responsible](https://privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/2024-11-21-s11-third-party-providers.pdf) for what happens to the information. If a provider uses it for its own purposes, such as AI training data, sharing it could be a disclosure. If client data is a big issue for you, that is when Flow State suggests a local setup, because the data never reaches a provider at all. Anthropic, for example, [says it won't use inputs or outputs from its commercial products for training by default](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) (its page dated 18 August 2026).",
    },
    {
      q: "How do I know a free open-source tool is safe to use in my business?",
      a: "Don't run it straight away on your live business. The joint guidance [Deploying AI Systems Securely](https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/), co-authored by NCSC New Zealand, says: \"Carefully inspect models, especially imported pre-trained models, inside a secure development zone prior to considering them for tuning, training, and deployment.\" Checking that is part of doing the work of learning what keeps you protected, which is the first thing Flow State asks of any business using AI.",
    },
    {
      q: "Can someone trick my AI into emailing out private files?",
      a: "It is a known risk, called prompt injection: hidden instructions in a document or web page that trick the model. The [joint guidance co-authored by NCSC New Zealand](https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/) warns about it and says to validate all input. The Privacy Commissioner also expects a person to check what the AI is about to do before it acts. That is one of the guardrails Flow State says to put in place.",
    },
    {
      q: "Is it cheaper to hire an AI consultant or a full-time AI specialist?",
      a: "For small to medium-sized companies, outsourcing costs less for custom automations and software development. It needs a retainer from Flow State, which is typically lower cost than a full-time employee. For larger companies, those with the equivalent of 15 or more full-time office staff, a full-time person with deep AI knowledge starts to be an economically viable cost. At that size they can speed up everyone's job and do augmented work in any area of the company. Flow State can set up the initial systems. Training key staff to run and use them isn't part of Flow State's standard offer, but it can be added case by case.",
    },
  ],
  closing: "If you want to talk through how to protect your business, or whether a local setup makes sense for your client data, [Flow State is happy to have a chat](/services/). A quick chat, no pitch deck.",
  figures: ["US$22,299", "NZ$11,499", "US$5,499", "NZ$46,600", "48.6%"],
  sources: [
    { label: "NCSC New Zealand, quarter one 2026 incidents", href: "https://www.ncsc.govt.nz/news/quarter-one-sees-significant-cyber-incidents/" },
    { label: "Own Your Online, top security tips for your business", href: "https://www.ownyouronline.govt.nz/business/get-protected/top-online-security-tips-for-your-business" },
    { label: "Privacy Commissioner, generative AI", href: "https://www.privacy.org.nz/resources-and-learning/a-z-topics/ai/generative-artificial-intelligence/" },
    { label: "Privacy Commissioner, AI and the Information Privacy Principles", href: "https://www.privacy.org.nz/assets/New-order/Resources-/Publications/Guidance-resources/AI-Guidance-Resources-/AI-and-the-Information-Privacy-Principles.pdf" },
    { label: "Privacy Act 2020, information privacy principle 5", href: "https://www.privacy.org.nz/privacy-principles/5/" },
    { label: "Deploying AI Systems Securely (joint guidance, NCSC New Zealand)", href: "https://www.ncsc.govt.nz/protect-your-organisation/deploying-ai-systems-securely/" },
    { label: "Artificial Analysis, DeepSeek V4.1 Flash, read 31 December 2026", href: "https://artificialanalysis.ai/models/deepseek-v4-1-flash" },
    { label: "Artificial Analysis, Claude Sonnet 5.5, read 31 December 2026", href: "https://artificialanalysis.ai/models/claude-sonnet-5-5" },
    { label: "FinSheet-Bench (arXiv, March 2026)", href: "https://arxiv.org/abs/2603.07316" },
  ],
  claims: [
    "Every line of the post: Jordan's copy, docs/interviews/keep-your-data-safe-while-using-ai-answers-jordan.md (his upload file, approved 2026-12-19), as written; only formatting changed: the summary (L12) is the /blog/ card; the opening paragraph (L24) is the intro; bold is removed, since the renderer has none, from the direct answer (L26), the six list lead-ins (L61 to L66), the two list lead-ins (L84, L85) and the three lead-ins (L74, L76, L78); the call to action (L120) is the closing line, its link written as the site path /services/; the schema blocks (L132 to L190) aren't pasted, as the page builds BlogPosting and FAQPage from the same data; published date set by the team for L10's PUBLISH_DATE; no hero photo (L14 says \"to choose\")",
    "Jordan ruled on 2026-12-19 on the two lines first cut from his approved file (the answers file keeps them as sent): the retainer line is restored as \"typically lower cost than a full-time employee\" in the outsource route (L84) and the last FAQ answer (L118), his wording as co-founder (D48), with no price stated so D06 holds; Flow State training staff to run and use the systems (L85, L118) is re-worded as outside the standard offer and available case by case, per D41",
    "Byline, title and author bio: D46 (the bio in the copy, L126, matches it word for word); author photo: the one already on /about/ (L9)",
    "Government and regulator statements, quoted or paraphrased from the pages linked in the post, as Jordan cites them in his upload file: NCSC New Zealand responded to 1,164 incidents in the first quarter of 2026, 437 of them phishing and credential harvesting (L34); Own Your Online backups and updates advice (L38, L39); Privacy Commissioner expectations for generative AI, \"ensure human review prior to acting\", and a privacy impact assessment (L40, L41); the Privacy Commissioner's AI guidance quotes (L49, L106); information privacy principle 5 (L68); the joint guidance Deploying AI Systems Securely, co-authored by NCSC New Zealand (L110, L114)",
    "Other companies' published prices under D45 (L51): US$22,299 for the Apple Mac Studio M5 Ultra with 512 GB of memory in the US, reported by TechRepublic on 30 October 2026 (https://www.techrepublic.com/article/news-apple-mac-studio-512gb-ram-price-specs/); NZ$11,499 for Apple's base Mac Studio in New Zealand, GST included (https://www.apple.com/nz/shop/buy-mac/mac-studio); US$5,499 for the same base model in the US. The NZ$46,600 figure is the post's own stated estimate (\"our own estimate, not a quote\") from applying the New Zealand to US gap in the base price to the US$22,299 price; it is not a Flow State price",
    "Third-party research figures under D45 (L74, L78): Artificial Analysis Intelligence Index version 5.1.1, December 2026, DeepSeek V4.1 Flash 40 at maximum effort, Claude Sonnet 5.5 38 at its standard setting and 52 at full effort, and the not-making-things-up scores of -1 and 30, both at maximum effort, seen 24 December 2026 (https://artificialanalysis.ai/models/deepseek-v4-1-flash and https://artificialanalysis.ai/models/claude-sonnet-5-5; the comparison page first cited is gone, and it gave DeepSeek 38); FinSheet-Bench, March 2026, ten top cloud models averaging 48.6% accuracy on the largest financial spreadsheet (https://arxiv.org/abs/2603.07316)",
    "Ollama and Anthropic statements, from their own pages: three of the five versions of DeepSeek V4.1 Flash offered by Ollama on 19 December 2026 were cloud versions (https://ollama.com/library/deepseek-v4.1-flash, L64); Anthropic says it won't use inputs or outputs from its commercial products for training by default, its page dated 18 August 2026 (https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training, L106). This is Anthropic's own statement quoted as its statement; it isn't the D51 line about the plans Flow State sets up",
    "Flow State's research and estimates, in Jordan's words (L51, L53, L74, L76): the cheapest setup found that does the job, that cheaper options score well below Claude Sonnet's standard setting, the speed of about a third to a half of Sonnet's, and the three to four minute estimate, each stated in the post as Flow State's own research or estimate and not as a client result or a price",
    "Flow State claims (what a local setup is and does, that Flow State can set it up, its advice on risk and on who should own governance, the two routes by office size, the retainer, and the offer to chat) (L26, L32, L45, L47, L49, L57, L59, L72, L78, L82 to L87, L91, L96, L106, L110, L114, L118, L120): Jordan as co-founder, D48; the system running on the client's own equipment and accounts, D39; the retainer, D06 (no price stated); no Flow State price or result is stated",
    "D30: goes out in the 2026-12-21 Weekly release; Jordan approved the upload file on 2026-12-19",
  ],
};

export default post;
