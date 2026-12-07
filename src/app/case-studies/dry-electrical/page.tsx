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
