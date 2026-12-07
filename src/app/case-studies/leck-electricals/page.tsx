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
