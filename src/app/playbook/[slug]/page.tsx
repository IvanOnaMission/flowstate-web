import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlaybookLessonView from "@/components/PlaybookLesson";
import { lessonBySlug, lessonPath, lessons, playbookTitle } from "@/content/playbook";

/** Static export: every lesson is built, and any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return lessons.map((lesson) => ({ slug: lesson.slug }));
}

const find = (slug: string) => {
  const lesson = lessonBySlug(slug);
  if (!lesson) notFound();
  return lesson;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const lesson = find((await params).slug);
  const path = lessonPath(lesson.slug);
  const title = `${lesson.kicker}: ${lesson.title}`;
  const description = `${lesson.description} ${playbookTitle}.`;
  return {
    title,
    description,
    // Workbook readers only. Kept out of search.
    robots: { index: false, follow: false },
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [{ url: lesson.poster ?? "/playbook/intro-poster.jpg" }],
    },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <PlaybookLessonView lesson={find((await params).slug)} />;
}
