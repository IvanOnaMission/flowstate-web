import StructuredData from "@/components/StructuredData";
import { pageDates } from "@/lib/page-dates";
import { conductionCompany, site } from "@/lib/site";

export type PageAuthor = "ivan" | "jordan";

const showDate = (d: string) =>
  new Date(`${d}T12:00:00+13:00`).toLocaleDateString("en-NZ", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Pacific/Auckland",
  });

/** Author and dates for Article JSON-LD. Dates come from src/lib/page-dates.ts. */
export function articleFields(path: string, who: PageAuthor = "ivan") {
  const dates = pageDates[path];
  if (!dates) throw new Error(`No git date for ${path}`);
  const author = who === "jordan"
    ? {
        "@type": "Person",
        "@id": `${site.url}/jordan-statham/#person`,
        name: "Jordan Statham",
        jobTitle: "Partner, Business Strategy",
        url: `${site.url}/jordan-statham/`,
        worksFor: conductionCompany,
      }
    : {
        "@type": "Person",
        name: "Ivan Barnett",
        jobTitle: "Founder of Flow State",
        url: `${site.url}/about/`,
      };
  return {
    datePublished: dates.published,
    dateModified: dates.modified,
    author,
    publisher: {
      "@type": "Organization",
      name: site.name,
      "@id": `${site.url}/#organization`,
    },
  };
}

export function LastUpdated({ path }: { path: string }) {
  const dates = pageDates[path];
  if (!dates) return null;
  return (
    <p className="mt-3 text-small text-mute">
      Last updated <time dateTime={dates.modified}>{showDate(dates.modified)}</time>
    </p>
  );
}

/** Article schema plus the visible last-updated line. */
export default function PageFreshness({ path, headline, description, author = "ivan" }: { path: string; headline: string; description?: string; author?: PageAuthor }) {
  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "Article",
        "@id": `${site.url}${path}#article`,
        headline,
        ...(description ? { description } : {}),
        ...articleFields(path, author),
        mainEntityOfPage: `${site.url}${path}`,
      }} />
      <LastUpdated path={path} />
    </>
  );
}
