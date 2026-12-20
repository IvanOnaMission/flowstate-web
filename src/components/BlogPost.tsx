import type { Metadata } from "next";
import Link from "next/link";
import SiteNav from "@/components/SiteNav";
import CallButton from "@/components/CallButton";
import StructuredData from "@/components/StructuredData";
import Rich from "@/components/Rich";
import Reveal from "@/components/Reveal";
import { FreeQuizLink } from "@/components/JordanDifferentiator";
import { callPromise, conductionCompany, site } from "@/lib/site";
import { authors, plain, type Author, type Block, type Post } from "@/lib/post-rules";
import { posts, postHref } from "@/lib/posts";

const fallbackImage = "/assets/hero/workshop-hook.jpg";
const p = "mt-5 max-w-measure text-[1.0625rem] leading-relaxed text-mute";
const a = "text-atlantic underline underline-offset-4";
/** A link that stands on its own line, not inside a sentence: a full fingertip tall (44px). */
const tap = "inline-flex min-h-11 min-w-11 items-center";

/** "2026-06-15" -> "15 June 2026". Read as a calendar date in UTC, so the day never shifts with the NZ daylight-saving offset. */
export const nzDate = (d: string) =>
  new Date(`${d}T12:00:00Z`).toLocaleDateString("en-NZ", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Metadata for a post page: a page's openGraph replaces the layout's, so the image goes in every time. */
export function postMetadata(post: Post): Metadata {
  const path = postHref(post);
  return {
    // absolute: the layout's "%s | Flow State" template would push the rendered title past the 50 to 60 rule.
    title: { absolute: post.metaTitle },
    description: post.description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: post.metaTitle,
      description: post.description,
      url: path,
      images: [post.image?.src ?? fallbackImage],
      publishedTime: post.published,
      modifiedTime: post.updated ?? post.published,
      authors: [authors[post.author].name],
    },
  };
}

function Blocks({ blocks }: { blocks: readonly Block[] }) {
  return blocks.map((b, i) =>
    typeof b === "string" ? (
      <p key={i} className={p}><Rich text={b} /></p>
    ) : "list" in b ? (
      <ul key={i} className="mt-5 max-w-measure list-disc space-y-3 pl-6 text-[1.0625rem] leading-relaxed text-mute">
        {b.list.map((li) => <li key={li}><Rich text={li} /></li>)}
      </ul>
    ) : "table" in b ? (
      <div key={i} className="mt-6">
        <div className="grid gap-3 md:hidden">
          {b.table.rows.map((row) => (
            <article key={row[0]} className="rounded-2xl border border-hair bg-white p-4">
              <h3 className="text-lg font-bold text-ink"><Rich text={row[0]} /></h3>
              <dl className="mt-3 grid gap-2 text-[0.98rem] leading-relaxed text-mute">
                {b.table.headers.slice(1).map((header, j) => (
                  <div key={header}>
                    <dt className="font-bold text-ink">{header}</dt>
                    <dd><Rich text={row[j + 1] ?? ""} /></dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
        <div className="hidden overflow-x-auto rounded-2xl border border-hair md:block">
          <table className="w-full min-w-[52rem] border-collapse text-left">
            <caption className="sr-only">{b.table.caption}</caption>
            <thead>
              <tr className="bg-sky-50 text-sm">
                {b.table.headers.map((header) => (
                  <th key={header} scope="col" className="px-4 py-3 font-bold text-ink">{header}</th>
                ))}
              </tr>
            </thead>
            <tbody className="text-[0.95rem] text-mute">
              {b.table.rows.map((row) => (
                <tr key={row[0]} className="border-t border-hair align-top">
                  {row.map((cell, j) => (
                    <td key={`${row[0]}-${j}`} className={`px-4 py-3 leading-relaxed ${j === 0 ? "font-bold text-ink" : ""}`}><Rich text={cell} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    ) : (
      <h3 key={i} className="mt-9 text-lg font-bold text-ink">{b.h3}</h3>
    ),
  );
}

function AuthorBox({ author }: { author: Author }) {
  if (!author.bio) return null;
  return (
    <section aria-labelledby="about-author" className="mt-14 border-t border-hair pt-9">
      <h2 id="about-author" className="text-xl font-bold text-ink">About the author</h2>
      <div className="mt-6 flex items-start gap-5">
        {author.photo && (
          // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimized
          <img className="h-28 w-24 shrink-0 rounded-lg object-cover sm:h-36 sm:w-28" src={author.photo.src} alt={author.photo.alt} width={author.photo.width} height={author.photo.height} />
        )}
        <p className="max-w-[60ch] text-[1.0625rem] leading-relaxed text-mute">{author.bio}</p>
      </div>
    </section>
  );
}

/**
 * A blog post laid out to playbook section 6.1: H1, byline with visible dates, the direct
 * answer, one H2 per searched question, "In short", FAQ, sources, one call to action, then the
 * author box and related posts. The BlogPosting and FAQPage schema are built from the same data
 * as the visible text, so they can't drift apart.
 */
export default function BlogPost({ post }: { post: Post }) {
  const path = postHref(post);
  const url = `${site.url}${path}`;
  const author: Author = authors[post.author];
  const related = posts.filter((x) => x.slug !== post.slug).slice(0, 4);
  return (
    <>
      <SiteNav />
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        headline: post.h1,
        description: post.description,
        datePublished: post.published,
        dateModified: post.updated ?? post.published,
        author: post.author === "jordan"
          ? {
              "@type": "Person",
              "@id": `${site.url}/jordan-statham/#person`,
              name: author.name,
              jobTitle: author.title,
              url: `${site.url}/jordan-statham/`,
              ...(author.photo ? { image: `${site.url}${author.photo.src}` } : {}),
              worksFor: [
                { "@id": `${site.url}/#organization` },
                conductionCompany,
              ],
            }
          : {
              "@type": "Person",
              name: author.name,
              jobTitle: author.title,
              url: `${site.url}${author.url}`,
              worksFor: { "@id": `${site.url}/#organization` },
            },
        publisher: { "@id": `${site.url}/#organization` },
        mainEntityOfPage: url,
        image: `${site.url}${post.image?.src ?? fallbackImage}`,
      }} />
      {post.faq.length > 0 && (
        <StructuredData data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "@id": `${url}#faq`,
          mainEntity: post.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
        }} />
      )}
      <main id="main" className="shell py-[clamp(3rem,6vw,5rem)]">
        <article className="max-w-[52rem]">
          <p className="text-base font-semibold text-atlantic"><Link className="inline-flex min-h-11 min-w-11 items-center" href="/blog/">Blog</Link></p>
          <h1 className="h-hero mt-3 max-w-[24ch] text-ink">{post.h1}</h1>
          <p className="mt-6 text-small text-mute">
            By <Link className="font-semibold text-ink" href={author.url}>{author.name}</Link>, {author.title} at Flow State
            <br />
            Published <time dateTime={post.published}>{nzDate(post.published)}</time>
            {post.updated && <> · Updated <time dateTime={post.updated}>{nzDate(post.updated)}</time></>}
          </p>
          {post.intro && <p className={p}><Rich text={post.intro} /></p>}
          <p className="mt-6 max-w-measure border-l-4 border-atlantic pl-5 text-[1.125rem] font-semibold leading-relaxed text-ink"><Rich text={post.directAnswer} /></p>
          {post.image && (
            // eslint-disable-next-line @next/next/no-img-element -- static export, images are unoptimized
            <img className="mt-10 w-full rounded-lg" src={post.image.src} alt={post.image.alt} width={post.image.width} height={post.image.height} />
          )}
          {post.sections.map((s) => (
            <section key={s.q}>
              <Reveal as="h2" variant="wipe" className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">{s.q}</Reveal>
              <Blocks blocks={s.a} />
            </section>
          ))}
          <section>
            <Reveal as="h2" variant="wipe" className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">In short</Reveal>
            <p className={p}><Rich text={post.inShort} /></p>
          </section>
          {post.faq.length > 0 && (
            <section>
              <Reveal as="h2" variant="wipe" className="h-sec mb-3 mt-14 max-w-[30ch] border-t border-hair pt-9 text-ink">FAQ</Reveal>
              {post.faq.map((f) => (
                <div key={f.q}>
                  <h3 className="mt-8 text-lg font-bold text-ink">{f.q}</h3>
                  <p className={p}><Rich text={f.a} /></p>
                </div>
              ))}
            </section>
          )}
          {post.sources && post.sources.length > 0 && (
            <>
              <h2 className="mt-14 border-t border-hair pt-9 text-xl font-bold text-ink">Sources</h2>
              <ul className="mt-5 grid">
                {post.sources.map((s) => (
                  <li key={s.href}><a className={`${tap} ${a}`} href={s.href} rel="noopener">{s.label}</a></li>
                ))}
              </ul>
            </>
          )}
          {post.closing && <p className={`${p} mt-12`}><Rich text={post.closing} /></p>}
          {post.quiz ? <FreeQuizLink className="mt-6" /> : null}
          <div className={`${post.closing || post.quiz ? "mt-7" : "mt-12"} flex flex-wrap items-center gap-6`}>
            <CallButton tone="atlantic" />
            <a className={`inline-flex min-h-11 items-center font-semibold ${a}`} href="/workflow-diagnostic/">See how getting started works</a>
          </div>
          <p className="mt-3 text-small text-mute">{callPromise}</p>
          <AuthorBox author={author} />
          <h2 className="mt-14 border-t border-hair pt-9 text-xl font-bold text-ink">More from the blog</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            <li><Link className={`flex min-h-11 items-center font-semibold ${a}`} href="/blog/">All posts →</Link></li>
            <li><Link className={`flex min-h-11 items-center font-semibold ${a}`} href="/questions/">Questions tradies ask about AI →</Link></li>
            {related.map((r) => (
              <li key={r.slug}><Link className={`flex min-h-11 items-center font-semibold ${a}`} href={postHref(r)}>{r.h1} →</Link></li>
            ))}
          </ul>
        </article>
      </main>
    </>
  );
}
