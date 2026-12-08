import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "A full overview of jobs in progress";
const description = "Flow State helped Dry Electrical automate its specialised job management, with a full overview of jobs in progress and their next stages.";
const path = "/case-studies/dry-electrical/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      title={title}
      path={path}
      lede="Dry Electrical's jobs are specialised. The manual admin around that job management was the gap, including a clear view of which jobs were in progress and what the next stage was."
      after={[
        // Added 2026-12-08 for D30 (issue 190). Sources: D54 (a, b); Q11 with D25 (i); Q12 with D14 and D25 (j); Q19 with D25 (p). No claim about which job software Dry Electrical uses.
        "Flow State starts by working out what a business needs most and what its priorities are, then picks the AI that suits it. The setup also differs from the AI built into a job management program. Flow State gives the AI the context of the whole business: the software it uses, its emails, its job management software, its calendar, its quoting platform and its business knowledge. It works like an employee who understands everything, not one who only works inside the job software.",
        "Flow State can work with any job management software. Where the software has full API access, which is a proper way for other systems to plug into it, the connection is direct. Where it doesn't, Flow State automates through the browser, which is more fiddly and can break when the screens change. Some software also lets you set your own job statuses. In Simpro, for example, each status can trigger an automation, so when a job moves to a new status the next step happens on its own.",
        "To build something like this, Flow State needs the price list, some past quotes and invoices, and access to the job software and Xero, which the client logs into themselves.",
      ]}
      outcomes={[
        "Specialised job management automated",
        "Less manual admin",
        "A full overview of jobs in progress",
        "The next stage of each job is visible",
      ]}
      how={[
        {
          title: "Start from how the jobs move",
          body: "The work starts from how a job moves through the team, where the details live, and what a good result looks like. For Dry Electrical that job is specialised job management.",
        },
        {
          title: "Automate the job view",
          body: "The automation shows which jobs are in progress and what the next stages are, so that chasing sits with the system instead of a person.",
        },
        {
          title: "Keep the software they already use",
          body: "The job software already running the jobs stays in place. The AI is connected around it, including Xero, rather than replacing it.",
        },
        {
          title: "Hand it over",
          body: "The team is shown how the overview fits into the day, and which decisions still come back to a person. Support is agreed before the build starts.",
        },
      ]}
      close="A business does not have to replace its job software to see the work. Flow State helped Dry Electrical automate the specialised job management, and the team can now see which jobs are in progress and what comes next. Book a call if that view is the gap."
    />
  );
}
