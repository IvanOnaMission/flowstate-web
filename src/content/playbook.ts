/**
 * Lessons for the free workbook, Building Your Best Employee Playbook.
 *
 * One row per lesson, in watching order. A stage video comes first, then its
 * walkthrough when there is one. To add or replace a film, set `video` to a
 * public mp4 path and `poster` to a still. Leave `video` unset and the player
 * shows Coming soon. Set `embed` instead of `video` for an external player
 * URL. The lesson stays in the sidebar either way.
 *
 * The mp4s in public/playbook/videos/ are already compressed and faststart.
 * Do not re-encode them.
 *
 * These pages are noindex. They are not in the nav, the footer, the sitemap
 * or llms.txt. Descriptions are one-line orientation, not results or prices.
 */

export const playbookTitle = "Building Your Best Employee Playbook";

/** Direct calendar, as specified for this workbook. Not the enquiry form. */
export const playbookAuditHref = "https://calendly.com/ivan-flowstate/30min";

export const playbookPdf = "/playbook/Flowstate-AI-Setup-Workbook.pdf";

/** Intro and the screen walkthroughs. */
export const playbookAspect = "1112 / 720";

/** Stage films shot at 1280x720. */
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
    description: "The background it needs so it works the way you do.",
    video: "/playbook/videos/s1-1.mp4",
    poster: "/playbook/posters/s1-1.jpg",
    duration: "1:27",
    aspect: wide,
  },
  {
    slug: "stage-1-walkthrough",
    group: "Stage 1",
    kind: "walkthrough",
    kicker: "Walkthrough",
    title: "Claude Team Setup, Instructions, Projects",
    description: "Screen walkthrough: Claude Team Setup, Instructions, Projects.",
    video: "/playbook/videos/s1-2.mp4",
    poster: "/playbook/posters/s1-2.jpg",
    duration: "7:17",
  },
  {
    slug: "stage-2",
    group: "Stage 2",
    kind: "stage",
    kicker: "Stage 2",
    title: "The AI Brain",
    description: "How the employee is set up to think.",
    video: "/playbook/videos/s2-1.mp4",
    poster: "/playbook/posters/s2-1.jpg",
    duration: "1:16",
    aspect: wide,
  },
  {
    slug: "stage-2-walkthrough",
    group: "Stage 2",
    kind: "walkthrough",
    kicker: "Walkthrough",
    title: "Connect GitHub to Claude for Job Context",
    description: "Screen walkthrough: Connect GitHub to Claude for Job Context.",
    video: "/playbook/videos/s2-2.mp4",
    poster: "/playbook/posters/s2-2.jpg",
    duration: "5:40",
  },
  {
    slug: "stage-3",
    group: "Stage 3",
    kind: "stage",
    kicker: "Stage 3",
    title: "Connect Your Tools",
    description: "Link the tools it should be able to use.",
    video: "/playbook/videos/s3-1.mp4",
    poster: "/playbook/posters/s3-1.jpg",
    duration: "0:34",
    aspect: wide,
  },
  {
    slug: "stage-3-walkthrough",
    group: "Stage 3",
    kind: "walkthrough",
    kicker: "Walkthrough",
    title: "Connecting AI to Your Business Tools",
    description: "Screen walkthrough: Connecting AI to Your Business Tools.",
    video: "/playbook/videos/s3-2.mp4",
    poster: "/playbook/posters/s3-2.jpg",
    duration: "7:23",
  },
  {
    slug: "stage-4",
    group: "Stage 4",
    kind: "stage",
    kicker: "Stage 4",
    title: "Focus",
    description: "Pick the work to do first.",
    video: "/playbook/videos/s4-1.mp4",
    poster: "/playbook/posters/s4-1.jpg",
    duration: "4:03",
    aspect: wide,
  },
  {
    slug: "stage-5",
    group: "Stage 5",
    kind: "stage",
    kicker: "Stage 5",
    title: "Skills",
    description: "The jobs you teach it to do your way.",
    video: "/playbook/videos/s5-1.mp4",
    poster: "/playbook/posters/s5-1.jpg",
    duration: "1:18",
    aspect: wide,
  },
  {
    slug: "stage-5-walkthrough",
    group: "Stage 5",
    kind: "walkthrough",
    kicker: "Walkthrough",
    title: "Train AI Like a New Starter",
    description: "Screen walkthrough: Train AI Like a New Starter.",
    video: "/playbook/videos/s5-2.mp4",
    poster: "/playbook/posters/s5-2.jpg",
    duration: "4:16",
  },
  {
    slug: "stage-6",
    group: "Stage 6",
    kind: "stage",
    kicker: "Stage 6",
    title: "Automations",
    description: "Repeatable jobs set up to run.",
    video: "/playbook/videos/s6-1.mp4",
    poster: "/playbook/posters/s6-1.jpg",
    duration: "1:41",
    aspect: wide,
  },
  {
    slug: "stage-6-walkthrough",
    group: "Stage 6",
    kind: "walkthrough",
    kicker: "Walkthrough",
    title: "Automations, Workflows, and Webhooks",
    description: "Screen walkthrough: Automations, Workflows, and Webhooks.",
    video: "/playbook/videos/s6-2.mp4",
    poster: "/playbook/posters/s6-2.jpg",
    duration: "7:53",
  },
  {
    slug: "stage-7",
    group: "Stage 7",
    kind: "stage",
    kicker: "Stage 7",
    title: "Team Adoption",
    description: "How the team starts using it.",
    video: "/playbook/videos/s7-1.mp4",
    poster: "/playbook/posters/s7-1.jpg",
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
    video: "/playbook/videos/s8-1.mp4",
    poster: "/playbook/posters/s8-1.jpg",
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
