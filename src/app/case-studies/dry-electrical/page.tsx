import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Dry Electrical: a full overview of jobs in progress";
const description = "Flow State helped Dry Electrical automate its specialised job management, with a full overview of jobs in progress and their next stages.";
const path = "/case-studies/dry-electrical/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return <CaseStudy title={title} lede="Flow State helped Dry Electrical automate its specialised job management. That reduces manual admin and gives a full overview of which jobs are in progress and what the next stages are." />;
}
