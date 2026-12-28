// Fails when a published URL has gone from the build without a redirect. Run after a build.
// Also checks public/_redirects (as copied to out/): targets must exist, and no chains.
//
// scripts/known-urls.txt is the memory: every path ever published, one per line. It is committed,
// so a page that was removed and released once still fails, and a shallow CI checkout is enough.
// A path in the sitemap but not in the list fails too, so new pages can't be forgotten.
//
// Usage (repo root): node scripts/check-removed-urls.mjs [out]
//   --add   append the sitemap paths missing from the list, then check
//
// Removing a page on purpose: add a redirect to public/_redirects. If no page covers the same
// question, change its line in known-urls.txt to "gone /path/  # why", and it may 404.

import { appendFileSync, existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "flowstate.net.nz";
const LIST = fileURLToPath(new URL("known-urls.txt", import.meta.url));
const bare = (p) => p.replace(/(.)\/+$/, "$1");

/** Path on our own site, or null for another host. Query and fragment dropped. */
export function localPath(url) {
  if (!/^(https?:)?\/\//i.test(url)) return url.split(/[?#]/)[0];
  const u = new URL(url, `https://${HOST}`);
  return u.hostname.replace(/^www\./, "") === HOST ? u.pathname : null;
}

/** Netlify _redirects rules: from [query=...] to [status][!] [conditions] */
export function parseRedirects(text) {
  return text.split(/\r?\n/).flatMap((line, i) => {
    const [from, ...rest] = line.replace(/(^|\s)#.*$/, "").trim().split(/\s+/);
    if (!from) return [];
    const at = rest.findIndex((t) => /^(\/|https?:)/i.test(t));
    if (at < 0) return [{ line: i + 1, from, to: "", status: 0 }];
    const [to, code = "", ...conditions] = rest.slice(at);
    return [{ line: i + 1, from, to, status: parseInt(code, 10) || 301, force: code.endsWith("!"),
      // Applies only to some visitors or query strings, so it doesn't cover the path.
      conditional: at > 0 || conditions.length > 0 }];
  });
}

/** Where a rule sends path, or null if the rule doesn't match it. Trailing slashes are ignored. */
export function apply(rule, path) {
  const from = localPath(rule.from);
  if (from === null || rule.conditional) return null;
  const names = [];
  const pattern = bare(from)
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\/\*$|\*$|:(\w+)/g, (m, name) => {
      names.push(name ?? "splat");
      return name ? "([^/]+)" : m === "*" ? "(.*)" : "(?:/(.*))?";
    });
  const found = bare(path).match(new RegExp(`^${pattern}$`));
  if (!found) return null;
  return names.reduce((to, name, i) => to.replaceAll(`:${name}`, found[i + 1] ?? ""), rule.to);
}

export function parseKnown(text) {
  return text.split(/\r?\n/).flatMap((line) => {
    const words = line.replace(/(^|\s)#.*$/, "").trim().split(/\s+/);
    const gone = words[0] === "gone";
    const path = words[gone ? 1 : 0];
    return path ? [{ path, gone }] : [];
  });
}

export const sitemapPaths = (xml) => [...xml.matchAll(/<loc>\s*(.*?)\s*<\/loc>/g)].map((m) => new URL(m[1]).pathname);

export function check(out, knownText) {
  const problems = [];
  const read = (f) => (existsSync(join(out, f)) ? readFileSync(join(out, f), "utf8") : "");
  const isFile = (p) => existsSync(p) && statSync(p).isFile();
  const built = (p) => {
    const at = join(out, decodeURIComponent(p));
    return isFile(at) || isFile(join(at, "index.html")) || isFile(`${bare(at)}.html`);
  };
  const rules = parseRedirects(read("_redirects"));
  const match = (path) => rules.find((r) => apply(r, path) !== null);
  const redirects = (r) => r && ((r.status >= 300 && r.status < 400) || r.status === 200);

  // Every rule: the target exists and doesn't redirect again.
  for (const r of rules) {
    if (!r.to) { problems.push(`_redirects line ${r.line}: no target for ${r.from}`); continue; }
    if (!redirects(r)) continue;
    const to = localPath(r.to);
    if (to === null || /[:*]/.test(to)) continue; // another site, or filled in per request
    const next = match(to);
    if (redirects(next) && (next.force || !built(to)))
      problems.push(`_redirects line ${r.line}: chain, ${r.from} goes to ${r.to}, which line ${next.line} redirects again`);
    else if (!built(to)) problems.push(`_redirects line ${r.line}: ${r.from} goes to ${r.to}, which isn't built`);
  }

  const known = parseKnown(knownText);
  for (const { path, gone } of known) {
    if (built(path)) {
      if (gone) problems.push(`${path}: marked gone in known-urls.txt but it is built. Remove "gone".`);
    } else if (!gone && !redirects(match(path)))
      problems.push(`${path}: was published, now not built and not redirected. Add a 301 to public/_redirects, or mark it "gone" in scripts/known-urls.txt.`);
  }

  const listed = new Set(known.map((k) => bare(k.path)));
  const unknown = sitemapPaths(read("sitemap.xml")).filter((p) => !listed.has(bare(p)));
  for (const p of unknown) problems.push(`${p}: in the sitemap but not in scripts/known-urls.txt. Run: node scripts/check-removed-urls.mjs --add`);

  return { problems, unknown, known: known.length };
}

if (process.argv[1]?.endsWith("check-removed-urls.mjs")) {
  const args = process.argv.slice(2);
  const out = args.find((a) => !a.startsWith("--")) ?? "out";
  if (!existsSync(join(out, "sitemap.xml"))) {
    console.error(`No built site in ${out}/. Run npm run build first.`);
    process.exit(2);
  }
  const text = () => readFileSync(LIST, "utf8");
  if (args.includes("--add")) {
    const { unknown } = check(out, text());
    if (unknown.length) appendFileSync(LIST, `${text().endsWith("\n") ? "" : "\n"}${unknown.join("\n")}\n`);
    console.log(`Added ${unknown.length} paths to scripts/known-urls.txt.`);
  }
  const { problems, known } = check(out, text());
  console.log(`Checked ${known} published paths and public/_redirects.`);
  console.log(problems.length ? `## Problems (${problems.length})\n\n${problems.map((p) => `- ${p}`).join("\n")}` : "No problems.");
  process.exitCode = problems.length ? 1 : 0;
}
