import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import {
  lessonGroups,
  lessonNeighbours,
  lessonPath,
  lessons,
  playbookAspect,
  playbookAuditHref,
  playbookPdf,
  playbookTitle,
  type PlaybookLesson,
} from "@/content/playbook";

const goldButton =
  "press inline-flex min-h-12 min-w-11 items-center justify-center gap-2.5 rounded-full bg-gold px-7 " +
  "text-base font-extrabold text-ink shadow-[0_14px_32px_-18px_rgba(6,40,61,0.6)] " +
  "hover:bg-[#e9bb2f] ![transition-property:transform,background-color,box-shadow]";

const quietControl =
  "press inline-flex min-h-12 items-center justify-center gap-2 px-1 text-base font-semibold text-mute " +
  "hover:text-ink ![transition-property:transform,color]";

/**
 * Workbook player. Desktop: every lesson in a left column, the film large
 * on the right. Phones: the column collapses into one menu above the film.
 * Server-rendered, so the list, the links and the video work with JS off.
 */
export default function PlaybookLessonView({ lesson }: { lesson: PlaybookLesson }) {
  const { index, prev, next } = lessonNeighbours(lesson.slug);
  const position = index + 1;
  const aspect = lesson.aspect ?? playbookAspect;

  return (
    <>
      <SiteNav />
      <main id="main" className="bg-white">
        <div className="shell pb-[clamp(4.5rem,9vw,7rem)] pt-[clamp(1.25rem,3vw,2rem)] lg:pt-[clamp(2.25rem,4vw,3.25rem)]">
          <div className="lg:grid lg:grid-cols-[18.75rem_minmax(0,1fr)] lg:items-start lg:gap-x-16 xl:grid-cols-[20rem_minmax(0,1fr)] xl:gap-x-20">
            <aside className="sticky top-6 hidden max-h-[calc(100dvh-3rem)] overflow-y-auto lg:block">
              <CourseHeading position={position} />
              <LessonList currentSlug={lesson.slug} />
              <WorkbookDownload className="mt-6" />
            </aside>

            <div className="min-w-0">
              <details className="group mb-5 rounded-2xl bg-white ring-1 ring-hair lg:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3.5 [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-gold text-[0.8125rem] font-bold tabular-nums text-ink"
                  >
                    {position}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-small font-semibold text-mute">Workbook</span>
                    <span className="mt-0.5 block truncate text-[1.02rem] font-bold tracking-[-0.015em] text-ink">
                      {position} of {lessons.length}
                      <span aria-hidden="true"> · </span>
                      {lesson.title}
                    </span>
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1 text-small font-semibold text-mute">
                    Lessons
                    <Caret />
                  </span>
                </summary>
                <div className="max-h-[min(32rem,60dvh)] overflow-y-auto border-t border-hair px-2 py-2">
                  <LessonList currentSlug={lesson.slug} />
                </div>
              </details>

              <Player lesson={lesson} aspect={aspect} />

              <header className="mt-8 sm:mt-11">
                <p className="eyebrow text-atlantic">
                  {lesson.kicker}
                  {lesson.duration ? (
                    <>
                      <span aria-hidden="true"> · </span>
                      <span className="text-mute">{lesson.duration}</span>
                    </>
                  ) : null}
                </p>
                <h1
                  className={
                    lesson.kind === "walkthrough"
                      ? "mt-3 max-w-[22ch] text-[clamp(1.85rem,3.2vw,2.65rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-balance text-ink"
                      : "mt-3 max-w-[16ch] text-[clamp(2.35rem,4.6vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.038em] text-balance text-ink sm:max-w-[18ch]"
                  }
                >
                  {lesson.title}
                </h1>
                <p className="mt-4 max-w-[38rem] text-[1.125rem] leading-relaxed text-mute">{lesson.description}</p>
              </header>

              <div className="mt-9 flex flex-col-reverse gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-8">
                {prev ? (
                  <Link href={lessonPath(prev.slug)} className={quietControl}>
                    <Arrow direction="left" />
                    Previous
                  </Link>
                ) : null}
                {next ? (
                  <Link href={lessonPath(next.slug)} className={`${goldButton} w-full sm:w-auto`}>
                    Next lesson
                    <Arrow direction="right" />
                  </Link>
                ) : null}
              </div>

              <WorkbookDownload className="mt-10 lg:hidden" />

              <div className="mt-14 max-w-[36rem] border-t border-hair pt-8">
                <p className="text-[1.0625rem] leading-relaxed text-ink">Want a hand setting this up?</p>
                <a
                  href={playbookAuditHref}
                  className={
                    next
                      ? "mt-2 inline-flex min-h-11 items-center text-[1.0625rem] font-bold text-ink underline decoration-gold decoration-2 underline-offset-[6px] hover:decoration-ink"
                      : `${goldButton} mt-5`
                  }
                >
                  Book a free 30-minute audit
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

function CourseHeading({ position }: { position: number }) {
  const width = `${(position / lessons.length) * 100}%`;
  return (
    <div className="px-2.5 pb-6">
      <p className="eyebrow text-atlantic">Workbook</p>
      <p className="mt-2.5 text-[1.125rem] font-extrabold leading-snug tracking-[-0.022em] text-ink">{playbookTitle}</p>
      <p className="mt-5 text-small font-semibold text-ink">
        Lesson {position} of {lessons.length}
      </p>
      <div className="mt-2.5 h-[3px] overflow-hidden rounded-full bg-hair" aria-hidden="true">
        <div className="h-full rounded-full bg-gold" style={{ width }} />
      </div>
    </div>
  );
}

function LessonList({ currentSlug }: { currentSlug: string }) {
  return (
    <nav aria-label="Lessons">
      {lessonGroups().map((group) => (
        <div key={group.name} className="mt-4 first:mt-0">
          <p className="px-2.5 pb-1 text-small font-bold tracking-[-0.01em] text-ink">{group.name}</p>
          <ol className="space-y-0.5">
            {group.items.map((item) => (
              <li key={item.slug}>
                <LessonLink lesson={item} current={item.slug === currentSlug} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </nav>
  );
}

function LessonLink({ lesson, current }: { lesson: PlaybookLesson; current: boolean }) {
  const filmed = Boolean(lesson.video || lesson.embed);
  const walkthrough = lesson.kind === "walkthrough";
  const stage = lesson.group.match(/^Stage (\d+)$/)?.[1];
  return (
    <Link
      href={lessonPath(lesson.slug)}
      aria-current={current ? "page" : undefined}
      className={`flex min-h-12 items-center gap-3 rounded-xl px-2.5 py-2 ${
        walkthrough ? "ml-3" : ""
      } ${current ? "bg-[#f3f5f6]" : "hover:bg-[#f6f8f9]"}`}
    >
      <span
        aria-hidden="true"
        className={`grid size-8 shrink-0 place-items-center rounded-full text-[0.8125rem] font-bold tabular-nums ${
          current ? "bg-gold text-ink" : filmed ? "bg-white text-ink ring-1 ring-hair" : "bg-white text-mute ring-1 ring-hair"
        }`}
      >
        {walkthrough ? <ScreenMark /> : stage ?? ""}
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`block truncate text-[0.9375rem] leading-tight tracking-[-0.012em] ${
            current ? "font-bold text-ink" : "font-semibold text-ink"
          }`}
        >
          {lesson.title}
        </span>
        <span className="mt-0.5 block truncate text-small leading-tight text-mute">
          {walkthrough ? "Walkthrough" : lesson.kicker}
          <span aria-hidden="true"> · </span>
          {filmed ? lesson.duration : "Coming soon"}
        </span>
      </span>
    </Link>
  );
}

function WorkbookDownload({ className = "" }: { className?: string }) {
  return (
    <a
      href={playbookPdf}
      download
      className={`flex min-h-11 items-center gap-3 rounded-2xl px-2.5 py-2 ring-1 ring-hair hover:bg-[#f6f8f9] ${className}`}
    >
      <picture>
        <source srcSet="/playbook/workbook-preview.webp" type="image/webp" />
        <img
          src="/playbook/workbook-preview.png"
          alt="Cover of the Building Your Best Employee Playbook workbook"
          width={1200}
          height={1484}
          className="h-16 w-auto shrink-0"
        />
      </picture>
      <span className="text-[0.9375rem] font-bold leading-snug tracking-[-0.01em] text-ink">
        Download the workbook (PDF)
      </span>
    </a>
  );
}

function Player({ lesson, aspect }: { lesson: PlaybookLesson; aspect: string }) {
  const frame =
    "overflow-hidden rounded-[1.25rem] bg-night shadow-[0_30px_80px_-36px_rgba(3,16,26,0.7)] ring-1 ring-black/10";
  const label = `${lesson.kicker}: ${lesson.title}`;
  if (lesson.video) {
    return (
      <div className={frame} style={{ aspectRatio: aspect }}>
        <video
          className="h-full w-full bg-night object-contain"
          src={lesson.video}
          poster={lesson.poster}
          controls
          playsInline
          preload="metadata"
          aria-label={label}
        />
      </div>
    );
  }

  if (lesson.embed) {
    return (
      <div className={frame} style={{ aspectRatio: aspect }}>
        <iframe
          className="h-full w-full"
          src={lesson.embed}
          title={label}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div
      className="flex items-center justify-center overflow-hidden rounded-[1.25rem] bg-[#f6f7f8] px-6 text-center shadow-[0_24px_70px_-40px_rgba(6,40,61,0.45)] ring-1 ring-hair"
      style={{ aspectRatio: aspect }}
    >
      <div className="max-w-[24rem]">
        <span
          aria-hidden="true"
          className="mx-auto grid size-16 place-items-center rounded-full bg-white shadow-[0_10px_30px_-16px_rgba(6,40,61,0.45)] ring-1 ring-hair"
        >
          <span className="size-2.5 rounded-full bg-gold" />
        </span>
        <p className="eyebrow mt-6 text-mute">Coming soon</p>
        <p className="mt-3 text-[clamp(1.35rem,2.4vw,1.75rem)] font-extrabold leading-tight tracking-[-0.03em] text-balance text-ink">
          {lesson.kicker}: {lesson.title}
        </p>
        <p className="mt-3 text-base leading-relaxed text-mute">This lesson is not filmed yet. It will play here.</p>
      </div>
    </div>
  );
}

function ScreenMark() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <rect x="2" y="3" width="12" height="8" rx="1.2" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 13.2h4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function Caret() {
  return (
    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 transition-transform duration-200 group-open:rotate-180">
      <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  const left = direction === "left";
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-4">
      <path
        d={left ? "M13 8H3M7 4 3 8l4 4" : "M3 8h10M9 4l4 4-4 4"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
