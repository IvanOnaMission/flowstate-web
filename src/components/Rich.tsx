import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { linkPattern } from "@/lib/post-rules";

const a = "text-atlantic underline underline-offset-4";

/** Renders [text](href) links inside a string. Links to our own domain become site paths. Used by blog posts and answer pages. */
export default function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(new RegExp(linkPattern.source, "g"))) {
    const [all, label, raw] = m;
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    const href = raw.startsWith(site.url) ? raw.slice(site.url.length) || "/" : raw;
    out.push(
      href.startsWith("/") ? (
        <Link key={i} className={a} href={href}>{label}</Link>
      ) : (
        <a key={i} className={a} href={href} rel="noopener">{label}</a>
      ),
    );
    last = i + all.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
