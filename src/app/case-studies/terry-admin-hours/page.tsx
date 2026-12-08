import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Over 10 hours a week back for a one-man electrical business";
const description = "Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin.";
const path = "/case-studies/terry-admin-hours/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      title={title}
      path={path}
      lede="Terry runs a one-man electrical business. In a business that size, the owner is usually also the person quoting, invoicing and chasing, on top of the work itself."
      outcomes={["Over 10 hours a week of admin back"]}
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
