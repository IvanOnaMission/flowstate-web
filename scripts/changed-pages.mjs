// Lists the pages whose text differs between two copies of the site, most changed first.
// Run it before the Monday release to see what the release will change, then send those pages
// to Google, Brave and Bing afterwards (docs/sops/blog-posts.md, step 7).
//
// Usage (repo root): npm run changed:pages [-- <old site> <new site>]
// Default: production against the staging branch deploy. Reads only; submits nothing.

import { fileURLToPath } from "node:url";
import { decode } from "./audit-site.mjs";

const PRODUCTION = "https://flowstate.net.nz";
const STAGING = "https://staging--flowstate-nz.netlify.app";

/** The page's own words: title, description and <main>, one block per line. No header or footer. */
export function pageLines(html) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, "");
  const main = (clean.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? clean.match(/<body\b[\s\S]*<\/body>/i)?.[0] ?? "")
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(?:p|h[1-6]|li|ul|ol|div|section|article|dt|dd|dl|tr|td|th|summary|details|a|br)\b[^>]*>/gi, "\n")
    .replace(/<[^>]+>/g, "");
  const title = clean.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  const description = clean.match(/<meta\b[^>]*name="description"[^>]*>/i)?.[0].match(/content="([^"]*)"/)?.[1] ?? "";
  return [title, description, ...main.split("\n")].map((l) => decode(l).replace(/\s+/g, " ").trim()).filter(Boolean);
}

/** Words in lines that only one side has. Moving a line doesn't count. */
export function changedWords(oldHtml, newHtml) {
  const count = new Map();
  for (const l of pageLines(oldHtml)) count.set(l, (count.get(l) ?? 0) - 1);
  for (const l of pageLines(newHtml)) count.set(l, (count.get(l) ?? 0) + 1);
  let added = 0, removed = 0;
  for (const [line, n] of count) {
    const words = line.split(" ").length * Math.abs(n);
    if (n > 0) added += words;
    else removed += words;
  }
  return { added, removed };
}

const get = async (url) => {
  const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
  return { status: res.status, body: res.status === 200 ? await res.text() : "" };
};

const sitemapPaths = async (site) => {
  const { status, body } = await get(`${site}/sitemap.xml`);
  if (status !== 200) throw new Error(`${site}/sitemap.xml returned ${status}`);
  return [...body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
};

export async function compare(oldSite, newSite) {
  const paths = [...new Set((await Promise.all([sitemapPaths(oldSite), sitemapPaths(newSite)])).flat())];
  const rows = [];
  const queue = [...paths];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let path; (path = queue.shift()); ) {
      const [a, b] = await Promise.all([get(oldSite + path), get(newSite + path)]);
      // Only a clean 404, 410 or redirect means "not there". Anything else is a failed read.
      for (const r of [a, b]) if (r.status !== 200 && ![301, 302, 308, 404, 410].includes(r.status)) throw new Error(`${path} returned ${r.status}`);
      const kind = a.status !== 200 && b.status !== 200 ? "missing" : a.status !== 200 ? "new" : b.status !== 200 ? "gone" : "changed";
      rows.push({ path, kind, ...changedWords(a.body, b.body) });
    }
  }));
  const changed = rows.filter((r) => r.kind !== "changed" || r.added + r.removed)
    .sort((x, y) => y.added + y.removed - x.added - x.removed || x.path.localeCompare(y.path));
  return { total: paths.length, changed };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [oldSite = PRODUCTION, newSite = STAGING] = process.argv.slice(2).map((s) => s.replace(/\/+$/, ""));
  const { total, changed } = await compare(oldSite, newSite);
  console.log(`Old: ${oldSite}\nNew: ${newSite}\n${changed.length} of ${total} pages differ.\n`);
  for (const r of changed) console.log(`${r.kind.padEnd(8)} +${r.added} -${r.removed} words  ${r.path}`);
}
