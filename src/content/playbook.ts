/**
 * Lessons for the free workbook, Building Your Best Employee Playbook.
 *
 * One row per lesson, in watching order. Each stage is one continuous film.
 * To add or replace a film, set `video` to a
 * public mp4 path and `poster` to a still. Leave `video` unset and the player
 * shows Coming soon. Set `embed` instead of `video` for an external player
 * URL. The lesson stays in the sidebar either way.
 *
 * The mp4s in public/playbook/videos/ are already compressed and faststart.
 * Do not re-encode them.
 *
 * These pages are noindex. They are not in the nav, the footer, the sitemap
 * or llms.txt. Descriptions are one-line orientation, not results or prices.
 *
 * /playbook/cybersecurity/ is a separate checklist, not a lesson. Do not add
 * a lesson with the slug "cybersecurity".
 */

export const playbookTitle = "Building Your Best Employee Playbook";

/** Direct calendar, as specified for this workbook. Not the enquiry form. */
export const playbookAuditHref = "https://calendly.com/ivan-flowstate/30min";

export const playbookPdf = "/playbook/Flowstate-AI-Setup-Workbook.pdf";

/** Intro frame. Stage films are 16:9. */
export const playbookAspect = "1112 / 720";

/** Stage films are 1920x1080 (16:9). */
const wide = "1280 / 720";

export type PlaybookLesson = {
  slug: string;
  /** Sidebar group heading: "Intro" or "Stage 1" through "Stage 8". */
  group: string;
  kind: "intro" | "stage" | "walkthrough";
  /** Short label above the title. */
  kicker: string;
  title: string;
  /** One line under the title. */
  description: string;
  /** Public mp4 path. Unset until the lesson is filmed. */
  video?: string;
  /** Still shown before play. Set this whenever `video` is set. */
  poster?: string;
  /** Visible length, for example "1:31". */
  duration?: string;
  /** CSS aspect-ratio. Defaults to the intro frame. */
  aspect?: string;
  /** External player URL. Used when `video` is unset. */
  embed?: string;
};

export const lessons: readonly PlaybookLesson[] = [
  {
    slug: "intro",
    group: "Intro",
    kind: "intro",
    kicker: "Intro",
    title: "Start here",
    description: "Ivan's welcome. Watch this first, then take the stages in order.",
    video: "/playbook/intro.mp4",
    poster: "/playbook/intro-poster.jpg",
    duration: "1:31",
  },
  {
    slug: "stage-1",
    group: "Stage 1",
    kind: "stage",
    kicker: "Stage 1",
    title: "Context",
    description: "The background it needs so it works the way you do, including a screen walkthrough.",
    video: "/playbook/videos/stage-1.mp4",
    poster: "/playbook/posters/stage-1.jpg",
    duration: "8:44",
    aspect: wide,
  },
  {
    slug: "stage-2",
    group: "Stage 2",
    kind: "stage",
    kicker: "Stage 2",
    title: "The AI Brain",
    description: "How the employee is set up to think, including a screen walkthrough.",
    video: "/playbook/videos/stage-2.mp4",
    poster: "/playbook/posters/stage-2.jpg",
    duration: "6:56",
    aspect: wide,
  },
  {
    slug: "stage-3",
    group: "Stage 3",
    kind: "stage",
    kicker: "Stage 3",
    title: "Connect Your Tools",
    description: "Link the tools it should be able to use, including a screen walkthrough.",
    video: "/playbook/videos/stage-3.mp4",
    poster: "/playbook/posters/stage-3.jpg",
    duration: "9:50",
    aspect: wide,
  },
  {
    slug: "stage-4",
    group: "Stage 4",
    kind: "stage",
    kicker: "Stage 4",
    title: "Focus",
    description: "Pick the work to do first.",
    video: "/playbook/videos/stage-4.mp4",
    poster: "/playbook/posters/stage-4.jpg",
    duration: "4:03",
    aspect: wide,
  },
  {
    slug: "stage-5",
    group: "Stage 5",
    kind: "stage",
    kicker: "Stage 5",
    title: "Skills",
    description: "The jobs you teach it to do your way, including a screen walkthrough.",
    video: "/playbook/videos/stage-5.mp4",
    poster: "/playbook/posters/stage-5.jpg",
    duration: "5:33",
    aspect: wide,
  },
  {
    slug: "stage-6",
    group: "Stage 6",
    kind: "stage",
    kicker: "Stage 6",
    title: "Automations",
    description: "Repeatable jobs set up to run, including a screen walkthrough.",
    video: "/playbook/videos/stage-6.mp4",
    poster: "/playbook/posters/stage-6.jpg",
    duration: "4:37",
    aspect: wide,
  },
  {
    slug: "stage-7",
    group: "Stage 7",
    kind: "stage",
    kicker: "Stage 7",
    title: "Team Adoption",
    description: "How the team starts using it.",
    video: "/playbook/videos/stage-7.mp4",
    poster: "/playbook/posters/stage-7.jpg",
    duration: "7:03",
    aspect: wide,
  },
  {
    slug: "stage-8",
    group: "Stage 8",
    kind: "stage",
    kicker: "Stage 8",
    title: "Map Your Business",
    description: "Map the business, the last stage of the playbook.",
    video: "/playbook/videos/stage-8.mp4",
    poster: "/playbook/posters/stage-8.jpg",
    duration: "6:51",
    aspect: wide,
  },
];

export function lessonPath(slug: string) {
  return `/playbook/${slug}/`;
}

export function lessonBySlug(slug: string) {
  return lessons.find((lesson) => lesson.slug === slug);
}

export function lessonNeighbours(slug: string) {
  const index = lessons.findIndex((lesson) => lesson.slug === slug);
  return {
    index,
    prev: index > 0 ? lessons[index - 1] : undefined,
    next: index >= 0 && index < lessons.length - 1 ? lessons[index + 1] : undefined,
  };
}

export function lessonGroups() {
  const groups: { name: string; items: PlaybookLesson[] }[] = [];
  for (const lesson of lessons) {
    const last = groups[groups.length - 1];
    if (!last || last.name !== lesson.group) groups.push({ name: lesson.group, items: [lesson] });
    else last.items.push(lesson);
  }
  return groups;
}
