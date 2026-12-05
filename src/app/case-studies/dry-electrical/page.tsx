import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "A full overview of jobs in progress";
const description = "Flow State helped Dry Electrical automate its specialised job management, with a full overview of jobs in progress and their next stages.";
const path = "/case-studies/dry-electrical/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return (
    <CaseStudy
      title={title}
      lede="Flow State helped Dry Electrical automate its specialised job management. That reduces manual admin and gives a full overview of which jobs are in progress and what the next stages are."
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
    />
  );
}
