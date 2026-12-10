import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Over 10 hours a week back for a one-man electrical business";
const description = "Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin, time that came on top of his days on the tools.";
const path = "/case-studies/terry-admin-hours/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      title={title}
      path={path}
      lede="Terry runs a one-man electrical business. In a business that size, the owner is usually also the person quoting, invoicing and chasing, on top of the work itself."
      outcomes={["Over 10 hours a week of admin back"]}
      after={[
        // Added 2026-12-08 for D30 (issue 190). Sources: D53 ("saving admin after days on the tools", "over 10 hours a week"); Q2 and D25 (l); Q3 and D25 (q); Q9 (D36); D59 (a).
        "In a one-man business the admin comes on top of days on the tools. Flow State helped Terry save admin time, and the result was over 10 hours a week back.",
        "Before anything is built, Flow State works out what the saved time is worth: hours saved a week, times your hourly rate, times 52, so you know what it's worth going in. How quickly the build pays for itself depends on what the owner does with the hours. If they go into work that grows the business, it pays back faster. If they disappear into other admin, it takes a lot longer.",
        "In a business this size Flow State starts with the one or two jobs that eat the most time, rather than building everything at once. For most trade businesses that is one of these: getting new leads, pricing quotes faster, landing more jobs, speeding up admin, answering emails, or bringing everything together on one screen. It is not only for quoting. Flow State's AI can help with all areas of a trade business.",
      ]}
      how={[
        {
          title: "Start where the time goes",
          body: "A free call looks at how the business runs, the software it uses, and one example of work that gets held up. The first helper is the job eating the most hours.",
        },
        {
          title: "Build the foundation",
          body: "Accounts are set up in the owner's name. The job software and Xero are connected, and the AI is given the prices, rules and processes. That takes 2 to 3 days.",
        },
        {
          title: "Add helpers one at a time",
          body: "Each helper is tested on real past jobs before it goes live. Anything a customer would see stays a draft until the owner approves it.",
        },
        {
          title: "Hand it over",
          body: "The owner is shown how it fits together, and which decisions come back to a person. You do not need to be technical. Support is agreed before the build starts.",
        },
      ]}
      close="If those hours are sitting with the owner, Flow State starts with the one job that takes the most of them. The result here is over 10 hours a week of admin back. Book a call and bring one recent example of work that gets held up."
    />
  );
}
