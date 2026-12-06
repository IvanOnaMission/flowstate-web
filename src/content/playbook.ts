/**
 * Lessons for the free workbook, Building Your Best Employee Playbook.
 *
 * One row per lesson. To drop a filmed lesson in later, set `video` to a
 * public mp4 path and `poster` to a still from it. Leave both unset and the
 * player shows Coming soon. The lesson stays in the sidebar either way.
 *
 * Remux new files with `ffmpeg -i in.mp4 -c copy -movflags +faststart out.mp4`
 * so playback can start on a phone before the whole file downloads.
 * If a later video is not the intro's frame, set `aspect` (CSS aspect-ratio).
 *
 * These pages are noindex. They are not in the nav, the footer, the sitemap
 * or llms.txt. Descriptions are one-line orientation, not results or prices.
 */

export const playbookTitle = "Building Your Best Employee Playbook";

/** Direct calendar, as specified for this workbook. Not the enquiry form. */
export const playbookAuditHref = "https://calendly.com/ivan-flowstate/30min";

/** Intro frame (1112×720). Every lesson uses it until one sets `aspect`. */
export const playbookAspect = "1112 / 720";

export type PlaybookLesson = {
  slug: string;
  /** Short label, shown above the title and in the sidebar. */
  kicker: string;
  title: string;
  /** One line under the title. */
  description: string;
  /** Public path, for example "/playbook/intro.mp4". Unset until it is filmed. */
  video?: string;
  /** Still shown before play. Set this whenever `video` is set. */
  poster?: string;
  /** Visible length, for example "1:31". */
  duration?: string;
  /** CSS aspect-ratio. Defaults to the intro frame so the player stays one size. */
  aspect?: string;
};

export const lessons: readonly PlaybookLesson[] = [
  {
    slug: "intro",
    kicker: "Intro",
    title: "Start here",
    description: "Ivan's welcome. Watch this first, then take the stages in order.",
    video: "/playbook/intro.mp4",
    poster: "/playbook/intro-poster.jpg",
    duration: "1:31",
  },
  {
    slug: "stage-1",
    kicker: "Stage 1",
    title: "Set up",
    description: "The first stage. Set up before you go further.",
  },
  {
    slug: "stage-2",
    kicker: "Stage 2",
    title: "The AI brain",
    description: "The second stage. How the employee is set up to think.",
  },
  {
    slug: "stage-3",
    kicker: "Stage 3",
    title: "Context",
    description: "The third stage. The background it needs to work your way.",
  },
  {
    slug: "stage-4",
    kicker: "Stage 4",
    title: "Comms",
    description: "The fourth stage. How it writes and replies.",
  },
  {
    slug: "stage-5",
    kicker: "Stage 5",
    title: "Skills",
    description: "The fifth stage. The jobs you teach it.",
  },
  {
    slug: "stage-6",
    kicker: "Stage 6",
    title: "Automate",
    description: "The sixth stage. Automate a piece of the work.",
  },
  {
    slug: "stage-7",
    kicker: "Stage 7",
    title: "Team",
    description: "The seventh stage. How the team uses it.",
  },
  {
    slug: "stage-8",
    kicker: "Stage 8",
    title: "Automate everything",
    description: "The last stage. Automate everything that is left.",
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
