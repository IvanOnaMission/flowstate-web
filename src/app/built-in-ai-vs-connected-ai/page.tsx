import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, site } from "@/lib/site";
import PageFreshness from "@/components/PageFreshness";

const path = "/built-in-ai-vs-connected-ai/";
const title = "Built-in AI vs connected external AI";
const description = "Built-in AI is the assistant inside one app, like Fergus or Simpro. Connected AI is a general AI that Flow State links to your software, email, files and know-how.";

type Fact = { label: string; text: string; unverified?: boolean };

const products: {
  name: string;
  status: string;
  href: string;
  source: string;
  facts: Fact[];
}[] = [
  {
    name: "Fergus Assistant and Fergus AI",
    status: "Announced 13 September 2026. Assistant is in Fergus web and Fergus Go. Fergus's help centre, the same day, still described Fergus AI as a newer experience, with a beta path.",
    href: "https://fergus.com/nz/assistant/",
    source: "Fergus NZ Assistant page, help centre, and the 13 September 2026 announcement",
    facts: [
      { label: "What it can see", text: "Jobs, customers, sites, schedules, quotes, costs and invoices already in that person's Fergus account. It follows their Fergus permissions." },
      { label: "What it can do", text: "Find information, set up jobs, prepare quotes and invoices, adjust the schedule, draft customer messages and build reports. For a one-off request, it shows the work before it creates, changes or sends anything. A scheduled automation is approved once, then runs without asking each time." },
      { label: "Email, files, accounting, prices, calendar", text: "It works inside Fergus. Voice-to-text is on the web. A fuller voice conversation is on Fergus Go. A live link to Gmail, Drive, a supplier price list kept elsewhere, or Xero is not described. Separately, Fergus has a connector that lets Claude or ChatGPT work with Fergus records." },
      { label: "Price and NZ", text: "Presented as part of Fergus, which is sold in New Zealand. A separate AI price was not on the pages checked. The AI terms say Fergus will tell you before charging a separate fee, and that pricing can change." },
      { label: "Training", text: "The customer owns their materials. Fergus's AI terms say raw, identifiable conversations and materials are not used to train a model shared across customers unless the customer opts in. Anonymised, aggregated data may be used to train Fergus systems, including trade-specific models. Third-party providers are told not to train their general models on customer materials where that option exists." },
      { label: "Hosting", text: "Where the models are hosted was not stated in the AI terms or on the Assistant pages.", unverified: true },
      { label: "Limits", text: "It only knows the Fergus record. The product page says you confirm before it creates, changes or sends. Fergus's automations guide says a scheduled automation won't ask each time it runs. The AI terms also say some actions may run without a separate final approval, and that outputs can be wrong. A public complaint roundup was not verified.", unverified: true },
    ],
  },
  {
    name: "Simpro JustDo",
    status: "Introduced at Simprosium 2026. Simpro's own article is dated 17 November 2026. Early access was advertised from 9 November 2026.",
    href: "https://www.simprogroup.com/blog/manual-data-entry-rekeying-jobs-field-service",
    source: "Simpro JustDo article and product page",
    facts: [
      { label: "What it can see", text: "Customers, jobs and history already in Simpro Lightning, plus an email, photo, PDF or spreadsheet. Simpro says Gmail and Google Drive can be connected as sources, so you can point JustDo at a message or a file." },
      { label: "What it can do", text: "Draft a job, a customer or a quote, create tasks in bulk, and raise a purchase order on a job that needs materials. It looks for an existing customer first. The team sees a preview and approves before anything sensitive is saved. JustAsk, a separate Lightning tool, answers questions about the business." },
      { label: "Email, files, accounting, prices, calendar", text: "Gmail and Drive are sources for a draft inside Simpro. Running the inbox, writing back into Xero, reading a supplier price list kept outside Simpro, or managing the calendar is not described." },
      { label: "Price and NZ", text: "JustDo comes with Simpro Lightning and draws on the same credits as other Lightning features. When credits run out, use stops until you buy more. The credit price was not published. Simpro sells to New Zealand. Whether every NZ account is on Lightning was not stated.", unverified: true },
      { label: "Training and hosting", text: "JustDo acts inside each user's existing permissions. Whether customer data trains a shared model, and where it is hosted, was not stated.", unverified: true },
      { label: "Limits", text: "Simpro says JustDo is still learning and will not cover every case. Credits can run out. A public complaint roundup was not verified.", unverified: true },
    ],
  },
  {
    name: "AroFlo JustDo, JustAsk and JobScribe",
    status: "AroFlo help for JustDo was updated 26 November 2026. These are AroFlo Lightning features. AroFlo is part of Simpro Group and sells in New Zealand.",
    href: "https://help.aroflo.com/articles/hg/justdo",
    source: "AroFlo help: JustDo, JustAsk, JobScribe, and AI privacy preferences",
    facts: [
      { label: "What it can see", text: "JustDo works with the AroFlo records that user is allowed to change. JustAsk answers questions across AroFlo business data. JobScribe reads a voice note, a file or a photo into the task." },
      { label: "What it can do", text: "JustDo can create jobs from an email, schedule, adjust quotes, log parts and raise purchase orders, if that user already has permission. Nothing is saved until the user says yes. JustAsk builds reports. AroFlo's help says a site comes with three JustAsk seats and can ask for up to five, though another line on the same page still says three is the most. Its natural-language questions use credits." },
      { label: "Email, files, accounting, prices, calendar", text: "You can attach an email, image or document for JustDo or JobScribe to read. A live connection to Gmail, Drive, Xero or an outside supplier list is not described." },
      { label: "Price and NZ", text: "JustDo and JustAsk are Lightning features. AroFlo's site says it is built for Australian and New Zealand businesses, and that AroFlo is part of Simpro Group. Field staff must opt in. A dollar price for the AI was not on the help pages. JustAsk credits can be bought. A webinar page says the subscription price does not change for Lightning. That price-lock line was not repeated on the JustDo help page.", unverified: true },
      { label: "Training and hosting", text: "AroFlo says field AI uses third-party providers, and the user must allow that first. It also says JustDo is trained on field-service workflows, APIs and historical operational data. Whether a customer's live data trains a model shared with other customers, and where it is hosted, was not stated.", unverified: true },
      { label: "Limits", text: "It follows that user's permission group. In the field app it saves one action at a time, and nothing is saved in bulk. The same help page also lists bulk rescheduling as a benefit, so ask AroFlo which applies in the office. The public site also names FieldReady, JobReady, JobScribe and JobBrief. Those pages make time and money claims that were not checked against a help article, so they are not repeated here. A public complaint roundup was not verified.", unverified: true },
    ],
  },
  {
    name: "ServiceM8 Office Agent",
    status: "Listed in ServiceM8's September 2026 update, with a help-centre guide. ServiceM8 has a New Zealand site.",
    href: "https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/introducing-office-agent",
    source: "ServiceM8 Office Agent help and the plans page",
    facts: [
      { label: "What it can see", text: "Jobs, clients, diary history, the ServiceM8 inbox, staff availability, forms and the business's ServiceM8 knowledge articles. The NZ site says auto-quote and auto-invoice also use notes, checklists, items, time, transcribed videos, email and SMS already in ServiceM8, and supplier invoices." },
      { label: "What it can do", text: "Find and summarise jobs, draft quotes and invoices, prepare email and SMS, prepare bookings and status changes. It prepares the action. Approving carries it out. Pro can run a scheduled task. The NZ site also describes a Phone Agent, a voice chat, and writing helpers. A separate price and a New Zealand go-live date for the Phone Agent were not on the pages checked." },
      { label: "Email, files, accounting, prices, calendar", text: "It can read the ServiceM8 inbox and prepare a message. A connection from the AI to Gmail, Drive, Xero, a supplier file outside ServiceM8, or an outside calendar is not described. ServiceM8 the product does list accounting sync. That is not the same as the AI using it." },
      { label: "Price and NZ", text: "Office Agent chat is included on current Starter, Growing, Premium and Premium Plus plans, with a daily allowance. Pro has its own monthly price on ServiceM8's page. The NZ marketing page says AI uses are included in paid plans; that was not reconciled with the Office Agent daily allowance." },
      { label: "Training and hosting", text: "Online chat is private to that staff member. Reports need the Advanced Reporting Pack. Whether the chat is used to train a model, and where it is hosted, was not stated.", unverified: true },
      { label: "Limits", text: "The Office Agent allowance is shared across the account and pauses when it is used up. There is no overage charge. What it can do depends on permissions and add-ons. A public complaint roundup was not verified.", unverified: true },
    ],
  },
  {
    name: "Tradify SmartTools",
    status: "SmartRead and SmartWrite are on Tradify's own feature and help pages. Tradify sells to New Zealand trades.",
    href: "https://www.tradifyhq.com/features/smarttools",
    source: "Tradify SmartTools, pricing, and help centre",
    facts: [
      { label: "What it can see", text: "A supplier invoice you upload as a PDF or photo, and the quote, invoice or email text you are already writing." },
      { label: "What it can do", text: "SmartRead creates a draft bill from that document. SmartWrite can fix spelling, change tone, summarise, or draft a description from line items. Tradify says you should review both before you approve or save." },
      { label: "Email, files, accounting, prices, calendar", text: "The file is one upload, not a live Drive or inbox connection. SmartRead adds lines as miscellaneous items even when a matching price-list item exists. Tradify the product can sync Google Calendar and Xero. SmartRead and SmartWrite are not described as using those connections." },
      { label: "Price and NZ", text: "SmartTools are on the Plus plan only. Plus is priced per user a month on Tradify's public pricing page, which does not show a New Zealand dollar price. Tradify sells to New Zealand trades.", unverified: true },
      { label: "Training and hosting", text: "Whether SmartTools train on customer documents, and where that processing is hosted, was not stated.", unverified: true },
      { label: "Limits", text: "Tradify's help centre says captured lines can disagree with the original bill, including extra adjustment lines. It always creates a new bill. It cannot add a scan to a bill that already exists. A wider complaint roundup was not verified.", unverified: true },
    ],
  },
  {
    name: "Xero JAX",
    status: "Just Ask Xero, on Xero's New Zealand site. Xero Central's About JAX article, written for Australia, still marks JAX as beta. The New Zealand page does not say beta.",
    href: "https://www.xero.com/nz/ai-in-accounting/jax/",
    source: "Xero NZ JAX page and Xero Central",
    facts: [
      { label: "What it can see", text: "The Xero data that user's role already allows. The New Zealand page talks about the books. The Australia help article also lists bank lines and an uploaded file." },
      { label: "What it can do", text: "The New Zealand page says it can answer questions and create invoices and quotes. The Australia help article also lists editing and sending those, bank reconciliation, and questions about an uploaded file. It does not run until someone asks. Whether every Australia feature is on in New Zealand was not stated on the NZ page.", unverified: true },
      { label: "Email, files, accounting, prices, calendar", text: "It is the accounting system. The Australia help article says you can upload a file into JAX. It does not see the job card, the photos on site, or the inbox outside Xero." },
      { label: "Price and NZ", text: "The New Zealand page says JAX chat is available to subscribers at no extra charge for now, and that Xero may change the price. What it can do still depends on the plan and the user role. Beta status is on the Australia help article, not on the NZ page." },
      { label: "Training", text: "Xero's NZ page says JAX does not use your data to train the models. Data sent to AWS, Microsoft Azure, GCP and OpenAI is not retained for their training. Nothing is sent unless you message JAX." },
      { label: "Hosting", text: "The model providers are named. The region those models run in for a New Zealand organisation was not stated on the JAX page.", unverified: true },
      { label: "Limits", text: "It can only do what that user can already do in Xero. A public complaint roundup of JAX in New Zealand trades was not verified.", unverified: true },
    ],
  },
];

type Voice = { text: string; meta: string; href: string };

const notes: Record<string, { suggest: string; voices: Voice[]; empty?: string; clients?: string }> = {
  "Fergus Assistant and Fergus AI": {
    suggest: "Use Fergus Assistant when the job, the price and the customer are already in Fergus. It can draft the quote or the invoice, and you still check it before anything is sent. It does not read a supplier price list kept in another folder, or an email thread, unless you hand it a file. When a quote needs last year's similar job, the inbox and that supplier file together, that is the work a connected external AI set up by Flow State is for.",
    voices: [],
    empty: "Not much public feedback yet. Capterra's Fergus reviews, updated 22 November 2026, and the Reddit threads checked talk about the job software. They do not discuss Fergus Assistant.",
  },
  "Simpro JustDo": {
    suggest: "Use JustDo to turn one email, photo or Drive file into a draft job or quote inside Simpro, then approve it. Public comments on Lightning's AI, which JustDo belongs to, say basic questions have come back wrong and the extra cost has not paid off for some businesses. A connected setup can use the inbox, the files, the supplier prices and how you run the job, and it is not tied to Simpro credits. Keep Simpro as the job record.",
    voices: [
      { text: "Asking the AI how much the business had invoiced that month \"produces wildly inaccurate answers\". After a price rise for Lightning, this owner built a connection to Claude and says it is well ahead of what they are now paying for.", meta: "Phi Stevenson, Trustpilot, 3 November 2026", href: "https://au.trustpilot.com/review/simprogroup.com" },
      { text: "\"AI and the lightning upgrade has been worthless to my company.\"", meta: "Jake B, managing director, G2, 2 November 2026", href: "https://www.g2.com/products/simpro/reviews" },
      { text: "\"Simpro lightning / just ask has yet to prove useful for the money being charged. Poor, Just ask has been a failure to date.\" The same review says the AI-generated notes work ok.", meta: "G2 review, submitted 30 August 2026. Simpro's reply names the reviewer Kon.", href: "https://www.g2.com/products/simpro/reviews" },
    ],
  },
  "AroFlo JustDo, JustAsk and JobScribe": {
    suggest: "Use JustDo for the job in front of you: a work order, the parts, or a purchase order, and tap yes before it saves. Public comments like the bill scanner. In the field app it still saves one action at a time, and JustAsk comes with three seats. When the office also needs the inbox, the files and the books in one go, Flow State connects those around AroFlo.",
    voices: [
      { text: "\"AI bill scanner is my new favourite toy, saves me so much time, better than email to import function by far.\"", meta: "Ausure A, bookkeeper, Capterra, 16 November 2026", href: "https://www.capterra.com/p/166811/AroFlo/reviews/" },
      { text: "\"Very simple to use, reliable & like the direction aroflo is heading with AI.\"", meta: "Jordan C, maintenance manager, Capterra, 12 November 2026", href: "https://www.capterra.com/p/166811/AroFlo/reviews/" },
      { text: "\"I like that you're adding AI; I just wish it were available for desktop users too.\"", meta: "Admin review, Capterra, 16 November 2026", href: "https://www.capterra.com/p/166811/AroFlo/reviews/" },
    ],
  },
  "ServiceM8 Office Agent": {
    suggest: "Use Office Agent to summarise a job, draft a quote or a payment reminder, and approve it before it sends. It sees the ServiceM8 inbox, not Gmail, Drive or a supplier file kept outside the app. The public comments found are about earlier ServiceM8 AI, not Office Agent. When the phone, the email outside ServiceM8 and the supplier prices all matter on the same job, that is the connected setup Flow State does.",
    voices: [
      { text: "\"The AI is constantly improving and the transcription were decent enough but it didn't had mind-blowing features which made the workflow easier just basic AI put in there.\" The writer also said they had not used ServiceM8 for about a year, so this is earlier than Office Agent.", meta: "Veliko D, G2, 7 May 2026", href: "https://www.g2.com/products/servicem8/reviews" },
      { text: "A 2026 roundup quotes an Australian App Store review from February 2026: \"AI agent has been a positive step forward too. Great help and time saver.\" That date is before ServiceM8's September 2026 Office Agent update. The original App Store review was not opened for this page.", meta: "Cited by FieldCamp, 14 October 2026", href: "https://fieldcamp.ai/uk/reviews/servicem8/" },
    ],
  },
  "Tradify SmartTools": {
    suggest: "Use SmartRead to photograph a supplier bill into a draft, then check every line before you approve it. Tradify says the lines can disagree with the bill, and they are added as miscellaneous items even when a price-list item matches. SmartWrite tidies the words you are already writing. Neither tool sees the inbox, the rest of the job, or Xero. Flow State is for the work that crosses those.",
    voices: [
      { text: "Tradify's own page quotes Cailin Westcott, Electrical Maintenance and Construction: \"LOVE LOVE LOOOVE the new SmartRead for Bills. Making life so much easier!\"", meta: "Tradify SmartTools page", href: "https://www.tradifyhq.com/features/smarttools" },
      { text: "A setup guide says SmartRead is not perfect: the writer has seen it misread handwritten notes on a receipt, and the draft still needs a check. Time-saved figures on that page are the writer's own estimate, not a measured result.", meta: "TrainAR, Tradify setup guide", href: "https://academy.trainar.ai/how-to-set-up-tradify-in-a-weekend-complete-uk-trades-walkthrough-2026/" },
    ],
  },
  "Xero JAX": {
    suggest: "Use JAX for a question about the books, or to draft an invoice or a quote, then check the numbers. A published test, and an accountant quoted in the same piece, found it slow or unable to answer a straightforward income question. It does not see the job card, the photos or the inbox. The job context stays with the connected AI Flow State sets up. The books stay in Xero.",
    voices: [
      { text: "A test asking for paid invoices over a set amount in the past 12 months returned a list that included an invoice below that amount, and showed only the first five of 18, with no link to the full list. The same article says JAX often sits on \"generating response\" while a person could have clicked to the answer.", meta: "Sholto Macpherson, Public Accountant, 11 September 2025", href: "https://publicaccountant.com.au/features/ai-assistants-accounting-software/" },
      { text: "\"I asked JAX what the income from a particular contact was each year (for 13 years)... That's what it should be able to do, but it couldn't.\" She pulled a report and edited it in Excel.", meta: "Kylie Parker, Lotus Accountants, quoted in the same article", href: "https://publicaccountant.com.au/features/ai-assistants-accounting-software/" },
    ],
  },
};

function ProductNote({ suggest, voices, empty, clients }: { suggest: string; voices: Voice[]; empty?: string; clients?: string }) {
  return (
    <div className="mt-6 grid overflow-hidden rounded-2xl border border-hair md:grid-cols-2">
      <div className="bg-[#EBFDFF] p-5">
        <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-atlantic">What Flow State suggests</h4>
        <p className="mt-3 text-[1.02rem] leading-relaxed text-ink">{suggest}</p>
      </div>
      <div className="border-t border-hair p-5 md:border-l md:border-t-0">
        <h4 className="text-sm font-bold uppercase tracking-[0.08em] text-ink">What users are saying</h4>
        {voices.length === 0 ? (
          <p className="mt-3 text-[1.02rem] leading-relaxed text-mute">{empty ?? "Not much public feedback yet."}</p>
        ) : (
          <ul className="mt-3 grid gap-4">
            {voices.map((voice) => (
              <li key={voice.meta} className="text-[1.02rem] leading-relaxed text-mute">
                <p>{voice.text}</p>
                <a className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-atlantic underline underline-offset-4" href={voice.href}>{voice.meta}</a>
              </li>
            ))}
          </ul>
        )}
        {clients ? (
          <p className="mt-4 border-t border-hair pt-4 text-[1.02rem] leading-relaxed text-mute">
            <span className="font-bold text-ink">What our clients have told us. </span>
            {clients}
          </p>
        ) : null}
      </div>
    </div>
  );
}

const examples = [
  {
    title: "A quote that needs more than the job card",
    body: "The current price is on a supplier list. A similar job was priced last year. The customer changed the scope by email. Simpro JustDo can be pointed at one Gmail message or one Drive file and draft a Simpro quote from it. None of the built-in tools, on the pages checked, read a supplier file kept outside the app, last year's notes in another folder, and the whole email thread as one piece of context.",
  },
  {
    title: "Chasing an invoice",
    body: "The job software knows the invoice is unpaid. The reason is in the inbox: the site contact asked for a new billing address. Built-in AI can prompt from the invoice. It is not described as reading that inbox note unless the message already sits in that app.",
  },
  {
    title: "A job summary with the photos",
    body: "The photos are in a Drive folder, not on the job card. Built-in AI can summarise what was typed into its own screen. A connected setup can be asked to use the folder as well. Flow State's privacy notice says a connected Google account may save files to Drive. That is not the same as every photo library being connected on day one.",
  },
];

const basics = [
  {
    q: "What is built-in AI?",
    a: "Built-in AI is the assistant inside one app, such as Fergus or Simpro. It only sees that app's data. Ask it for a quote and it can use the job already on the card. It cannot see the supplier price list in another folder, or the email where the customer changed the job.",
  },
  {
    q: "What is connected external AI?",
    a: "Connected external AI is a general AI, like Claude or ChatGPT, that Flow State connects to all your software, email, files and your business know-how. It has the full context of a job, so it works like an employee. The same quote can use the supplier prices, a similar job from last year and that email, then leave a draft for you to check.",
  },
] as const;

const faqs = [
  {
    q: "Does built-in AI replace Flow State?",
    a: "No. Built-in AI is a good fit when the job, the price and the message already live in that one app. Flow State is for work that also needs the email, the files, the supplier prices and the way the business runs.",
  },
  {
    q: "Fergus, Simpro and AroFlo have AI now. Do I still need Flow State?",
    a: "Keep the job software. Their AI is the simple way to draft a job, a quote or an invoice inside that app, and a person still approves it. Flow State connects that app to the other tools and sets the foundation up in the owner's name.",
  },
  {
    q: "Is a ChatGPT or Claude subscription enough?",
    a: "A general chat window is cheap and immediate, and it can draft a good email from what you paste in. It does not see live jobs, and it does not write back into the job software, unless someone connects it. Flow State does that connection. The trade-off is setup time, a build cost, and more care about who can see what.",
  },
  {
    q: "Where does the data live, and does Flow State train on it?",
    a: "Flow State sets the accounts up in the owner's name. The business AI plans Flow State sets up do not train on your data by default. You also pay your own running costs for hosting and AI. A connected system can see more tools, so a mistake can reach further. Anything a customer would see stays a draft until the owner approves it.",
  },
  {
    q: "What does Flow State cost, next to AI that is included?",
    a: "Built-in AI is included with the app, or with a higher plan or add-on. Business Essentials, the Flow State starting build, is priced by the size of the business and the scope. A retainer after that is optional. The workbook and the PDF of over 100 automations are free after a short quiz.",
  },
] as const;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, images: ["/assets/hero/workshop-hook.jpg"] },
};

export default function Page() {
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${site.url}${path}#faq`,
        mainEntity: [...basics, ...faqs].map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }} />
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[76rem]">
          <p className="eyebrow mb-5 text-atlantic">A fair comparison</p>
          <h1 className="h-hero max-w-[20ch] text-ink">Built-in AI vs connected external AI</h1>
          <PageFreshness path={path} headline={title} description={description} />
          <p className="mt-6 max-w-[68ch] text-[1.125rem] leading-relaxed text-ink">
            Fergus, Simpro, AroFlo, ServiceM8, Tradify and Xero now ship AI inside the product you already pay for. The notes below come from each vendor&apos;s own pages. Where a page did not say, it is marked unverified. Nothing here is a client result.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {basics.map((item) => (
              <section key={item.q} className="rounded-2xl border border-hair bg-sky-50 p-[clamp(1.25rem,2vw,1.75rem)]">
                <h2 className="text-xl font-bold text-ink">{item.q}</h2>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute">{item.a}</p>
              </section>
            ))}
          </div>

          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">At a glance</h2>
          <div className="mt-6 grid gap-3 md:hidden">
            {[
              ["Fergus", "The Fergus job", "Not described", "Yes, on the product page", "Yes"],
              ["Simpro JustDo", "The Simpro record, plus Gmail or Drive as a source", "Sources only. The draft stays in Simpro", "Yes", "Sold in NZ. Lightning coverage unverified."],
              ["AroFlo", "The AroFlo record, plus a file you attach", "Not described", "Yes", "Yes, with Lightning"],
              ["ServiceM8", "The ServiceM8 job, inbox and stored messages", "Not described", "Yes", "Yes"],
              ["Tradify", "One uploaded bill, or the text you are writing", "Not described", "Yes, before you approve", "Yes. Price on Tradify's pricing page. NZ price unverified."],
              ["Xero JAX", "The books that user may already see", "Not described", "You prompt every action", "Yes. Beta is on the AU help article."],
              ["Flow State", "Job software, email, files, prices and how you run things", "Yes, once those tools are connected", "Yes, for anything a customer sees", "Yes. Set up in the owner's name."],
            ].map((row) => (
              <article key={row[0]} className={`rounded-2xl border border-hair p-4 ${row[0] === "Flow State" ? "bg-[#EBFDFF]" : "bg-white"}`}>
                <h3 className="text-lg font-bold text-ink">{row[0]}</h3>
                <dl className="mt-3 grid gap-2 text-[0.98rem] leading-relaxed text-mute">
                  <div><dt className="font-bold text-ink">Sees</dt><dd>{row[1]}</dd></div>
                  <div><dt className="font-bold text-ink">Leaves its own app</dt><dd>{row[2]}</dd></div>
                  <div><dt className="font-bold text-ink">You check first</dt><dd>{row[3]}</dd></div>
                  <div><dt className="font-bold text-ink">In NZ</dt><dd>{row[4]}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-hair md:block">
            <table className="w-full min-w-[52rem] border-collapse text-left">
              <caption className="sr-only">What each AI can see, and whether it leaves its own app</caption>
              <thead>
                <tr className="bg-sky-50 text-sm">
                  <th scope="col" className="px-4 py-3 font-bold text-ink">Product</th>
                  <th scope="col" className="px-4 py-3 font-bold text-ink">Sees</th>
                  <th scope="col" className="px-4 py-3 font-bold text-ink">Leaves its own app</th>
                  <th scope="col" className="px-4 py-3 font-bold text-ink">You check first</th>
                  <th scope="col" className="px-4 py-3 font-bold text-ink">In NZ</th>
                </tr>
              </thead>
              <tbody className="text-[0.95rem] text-mute">
                {[
                  ["Fergus", "The Fergus job", "Not described", "Yes, on the product page", "Yes"],
                  ["Simpro JustDo", "The Simpro record, plus Gmail or Drive as a source", "Sources only. The draft stays in Simpro", "Yes", "Sold in NZ. Lightning coverage unverified."],
                  ["AroFlo", "The AroFlo record, plus a file you attach", "Not described", "Yes", "Yes, with Lightning"],
                  ["ServiceM8", "The ServiceM8 job, inbox and stored messages", "Not described", "Yes", "Yes"],
                  ["Tradify", "One uploaded bill, or the text you are writing", "Not described", "Yes, before you approve", "Yes. Price on Tradify's pricing page. NZ price unverified."],
                  ["Xero JAX", "The books that user may already see", "Not described", "You prompt every action", "Yes. Beta is on the AU help article."],
                  ["Flow State", "Job software, email, files, prices and how you run things", "Yes, once those tools are connected", "Yes, for anything a customer sees", "Yes. Set up in the owner's name."],
                ].map((row) => (
                  <tr key={row[0]} className="border-t border-hair align-top">
                    {row.map((cell, i) => (
                      <td key={`${row[0]}-${i}`} className={`px-4 py-3 leading-relaxed ${i === 0 ? "font-bold text-ink" : ""} ${row[0] === "Flow State" ? "bg-[#EBFDFF]" : ""}`}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">Each product, from its own pages</h2>
          <div className="mt-6 grid gap-5">
            {products.map((p) => (
              <article key={p.name} className="rounded-2xl border border-hair bg-white p-[clamp(1.25rem,2vw,1.75rem)]">
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold text-ink">
                    <a className="underline decoration-atlantic/30 underline-offset-4 hover:decoration-atlantic" href={p.href}>{p.name}</a>
                  </h3>
                  <p className="text-sm text-mute">{p.source}</p>
                </div>
                <p className="mt-3 max-w-[75ch] text-[1.0625rem] leading-relaxed text-mute">{p.status}</p>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                  {p.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-sm font-bold text-ink">{f.label}{f.unverified ? <span className="ml-2 font-semibold text-atlantic">Unverified</span> : null}</dt>
                      <dd className="mt-1 text-[0.98rem] leading-relaxed text-mute">{f.text}</dd>
                    </div>
                  ))}
                </dl>
                {notes[p.name] ? <ProductNote {...notes[p.name]} /> : null}
              </article>
            ))}
          </div>

          <p className="mt-6 max-w-[68ch] text-[1.0625rem] leading-relaxed text-mute">
            Other names come up in New Zealand, including WorkflowMax. A current vendor page for a trades job-management AI, with the same kind of detail as the six above, was not confirmed, so they are not given a row. A general chat tool is covered in the next section.
          </p>

          <h2 className="h-sec mb-3 mt-14 max-w-[28ch] border-t border-hair pt-9 text-ink">A connected model, such as Claude or ChatGPT</h2>
          <p className="mt-5 max-w-[68ch] text-[1.0625rem] leading-relaxed text-mute">
            Flow State uses a general AI, connected to the tools, rather than the assistant built into one app. That is a different trade.
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ["Setup", "Switching on the assistant inside Fergus, Simpro or AroFlo is the vendor's own control. Flow State starts with a free 30-minute call and a plan, then a foundation of 2 to 3 days, then helpers one at a time. A bare ChatGPT or Claude subscription is faster still, and it stops at whatever you paste in."],
              ["Cost", "Built-in AI is included, or a small add-on. Business Essentials is priced by the size of the business and the scope. A retainer after that is optional. You also pay the running cost of hosting and the AI. A chat subscription on its own is cheaper and does less."],
              ["Maintenance", "The vendor maintains the AI inside their app. A connected setup needs someone when a login, a file layout or an API changes. Flow State can do that on a retainer. Without one, changes are agreed as further work. Response times were not published."],
              ["Security and risk", "The business AI plans Flow State sets up do not train on your data by default, and the accounts are in the owner's name. The risk is the opposite of a narrow app: a connected assistant can see more, so a wrong draft or a wide permission can reach more tools. Customer-facing work stays a draft until the owner approves it."],
            ].map(([h, b]) => (
              <article key={h} className="rounded-2xl border border-hair p-5">
                <h3 className="text-lg font-bold text-ink">{h}</h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute">{b}</p>
              </article>
            ))}
          </div>

          <h2 className="h-sec mb-3 mt-14 max-w-[28ch] border-t border-hair pt-9 text-ink">When built-in AI is enough</h2>
          <ul className="mt-5 grid max-w-[70ch] gap-3 text-[1.0625rem] leading-relaxed text-mute">
            <li>The job, the price and the customer are already in Fergus, Simpro, AroFlo, ServiceM8 or Tradify, and you want a draft without leaving that screen.</li>
            <li>You want a supplier bill read into Tradify, or a books question answered in Xero, and you will check the result.</li>
            <li>You would rather not pay for a separate setup. The AI in the subscription is the right size of tool.</li>
          </ul>

          <h2 className="h-sec mb-3 mt-14 max-w-[28ch] border-t border-hair pt-9 text-ink">When the job crosses more than one tool</h2>
          <p className="mt-5 max-w-[68ch] text-[1.0625rem] leading-relaxed text-mute">
            These are examples of the kind of job. They are not results from a named client.
          </p>
          <div className="mt-6 grid gap-4">
            {examples.map((ex) => (
              <article key={ex.title} className="rounded-2xl border border-hair bg-sky-50 p-5">
                <h3 className="text-lg font-bold text-ink">{ex.title}</h3>
                <p className="mt-3 max-w-[72ch] text-[1.0625rem] leading-relaxed text-mute">{ex.body}</p>
              </article>
            ))}
          </div>

          <h2 className="h-sec mb-3 mt-14 max-w-[24ch] border-t border-hair pt-9 text-ink">How Flow State does it</h2>
          <ol className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              ["1. Agree the first job", "A free call finds where the time goes. If it is a fit, Flow State writes a plan. Scope and rate are agreed before any build."],
              ["2. Put the foundation in your name", "In 2 to 3 days Flow State opens the accounts in the owner's name, connects the job software and Xero, and builds the AI brain from the prices, the rules and the processes."],
              ["3. Connect the context", "The assistant is not limited to one app. Email, files, the job history and how you run things can sit in the same picture. New tools are tried first on Jordan Statham's own electrical business. He has been automating it for five years."],
              ["4. Hand it over", "Helpers are added one at a time and tested on real past jobs. Flow State shows the team how it fits. Anything a customer would see stays a draft until the owner approves it."],
            ].map(([h, b]) => (
              <li key={h} className="rounded-2xl border border-hair p-5">
                <h3 className="text-lg font-bold text-ink">{h}</h3>
                <p className="mt-3 text-[1.0625rem] leading-relaxed text-mute">{b}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/fergus-automation/">Fergus automation →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/simpro-automation/">Simpro automation →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/guides/job-software-or-custom-ai/">Job software or custom AI →</Link>
            <Link className="inline-flex min-h-11 items-center font-semibold text-atlantic underline underline-offset-4" href="/services/">How getting started works →</Link>
          </p>

          <h2 className="h-sec mb-3 mt-14 max-w-[16ch] border-t border-hair pt-9 text-ink">Questions</h2>
          {faqs.map((f) => (
            <div key={f.q} className="mt-8">
              <h3 className="max-w-[42ch] text-lg font-bold text-ink">{f.q}</h3>
              <p className="mt-3 max-w-[68ch] text-[1.0625rem] leading-relaxed text-mute">{f.a}</p>
            </div>
          ))}

          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3">
            <CallButton tone="atlantic" />
            <FreeQuizLink />
          </div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>

          <h2 className="mt-14 border-t border-hair pt-9 text-xl font-bold text-ink">Sources</h2>
          <ul className="mt-4 grid max-w-[75ch] gap-2 text-[1rem] leading-relaxed text-mute">
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.globenewswire.com/news-release/2026/09/13/3360663/0/en/fergus-launches-ai-first-job-management-for-tradespeople.html">Fergus announcement, 13 September 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://fergus.com/nz/assistant/">Fergus Assistant, New Zealand site</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://help.fergus.com/en/articles/18484955-automations-in-fergus-assistant">Automations in Fergus Assistant, read 30 December 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://help.fergus.com/en/articles/15439294-what-is-the-fergus-mcp-server">Fergus MCP Server, read 30 December 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://help.fergus.com/en/articles/16935791-what-is-ai-at-fergus">What is AI at Fergus, help centre, 13 September 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://22232950.fs1.hubspotusercontent-na1.net/hubfs/22232950/Fergus%20AI%20Terms%20of%20Service.pdf">Fergus AI terms (PDF)</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.simprogroup.com/blog/manual-data-entry-rekeying-jobs-field-service">Simpro, Introducing JustDo, 17 November 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.simprogroup.com/features/justdo-ai-office-assistant-field-service">Simpro JustDo product page</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://help.aroflo.com/articles/hg/justdo">AroFlo help, JustDo, updated 26 November 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://help.aroflo.com/articles/hg/justask-quick-start">AroFlo help, JustAsk quick start, including the seat limit, updated 9 December 2026</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://aroflo.com/about-aroflo">AroFlo, about the company, Australia and New Zealand</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.servicem8.com/september-2026-update">ServiceM8, September 2026 update</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.servicem8.com/nz/ai-job-management-software-for-trade-contractors">ServiceM8 New Zealand AI page</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://support.servicem8.com/help-center/servicem8-add-ons/office-agent/office-agent-plans-and-daily-usage">ServiceM8 Office Agent plans and daily usage</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.tradifyhq.com/pricing">Tradify pricing, Plus plan</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.tradifyhq.com/features/smarttools">Tradify SmartTools</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://help.tradifyhq.com/hc/en-us/articles/38204367222169-Use-SmartRead-to-Create-Bills-on-Tradify-Web">Tradify help, SmartRead</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://www.xero.com/nz/ai-in-accounting/jax/">Xero NZ, JAX</a></li>
            <li><a className="text-atlantic underline underline-offset-4" href="https://central.xero.com/0/article/About-Just-Ask-Xero-JAX-AU">Xero Central, About JAX (beta)</a></li>
          </ul>
        </article>
      </main>
    </>
  );
}
