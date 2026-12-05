import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Leck Electricals uses AI every day, most of all for quoting";
const description = "Leck Electricals is set up with Flow State's AI foundation, and its owner now uses AI every day, most of all for quoting.";
const path = "/case-studies/leck-electricals/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return <CaseStudy title={title} lede={description} />;
}
