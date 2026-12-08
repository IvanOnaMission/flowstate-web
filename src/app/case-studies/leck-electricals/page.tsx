import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Using AI every day, most of all for quoting";
const description = "Leck Electricals is set up with Flow State's AI foundation, and its owner now uses AI every day, most of all for quoting.";
const path = "/case-studies/leck-electricals/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      title={title}
      path={path}
      lede="Leck Electricals came to Flow State for the AI foundation. The owner now uses AI every day, most of all for quoting, and he still approves what a customer sees."
      after={[
        // Added 2026-12-08 for D30 (issue 190). How Flow State builds quoting in general, not a claim about Leck's own quotes: Q6, D25 (b, c, p), D59 (a).
        "Here is how Flow State builds quoting. The AI drafts the quote in Xero or the job software from the owner's price list and the job notes. Supplier pricing can be pulled in, and the draft can be put together as a PDF quote pack from a proposal template. Anything the AI can't price is marked CHECK instead of a made-up number.",
        "Quoting works best on repeatable jobs. Big tender-style jobs still need the owner's judgement, and pricing a job on its own is something Flow State's AI does not do. To build it, Flow State needs the price list, some past quotes and invoices, and access to the job software and Xero, which the client logs into themselves.",
        "Quoting is where Leck Electricals uses AI most, but it is not the limit. Flow State's AI can help with all areas of a trade business, from marketing to client management, admin and retention.",
      ]}
      outcomes={[
        "Set up with the AI foundation",
        "The owner uses AI every day",
        "Quoting is where he uses it most",
        "The owner still approves what a customer sees",
      ]}
      how={[
        {
          title: "Set up the AI foundation",
          body: "Accounts go in the owner's name. The job software and Xero are connected, and the AI is given the prices, rules and processes. That foundation takes 2 to 3 days. Leck Electricals is set up with it.",
        },
        {
          title: "Use it for quoting",
          body: "The owner uses it every day, most of all for quoting. A quote is prepared as a draft. He checks the scope, quantities and prices, and approves it before it is sent.",
        },
        {
          title: "Hand it over",
          body: "He is shown how it fits into the day's work, and which decisions come back to him. Support is agreed before the build starts.",
        },
      ]}
      close="The useful test is whether the owner actually uses it in the day. At Leck Electricals he does, most of all for quoting, and he still approves anything a customer sees. Book a call if quoting is the job you want drafted first."
    />
  );
}
