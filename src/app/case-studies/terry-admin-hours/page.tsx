import CaseStudy, { caseMetadata } from "@/components/CaseStudy";

const title = "Over 10 hours a week back for a one-man electrical business";
const description = "Terry runs a one-man electrical business. Flow State has helped him save over 10 hours a week of admin.";
const path = "/case-studies/terry-admin-hours/";

export const metadata = caseMetadata(title, description, path);

export default function Page() {
  return <CaseStudy title={title} lede={description} />;
}
