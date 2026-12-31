// Audit the built site in out/ after a build (docs/plan-jordan-gaps.md, "Audit after each build").
// Local only: no network, no dependencies.
//
// Usage (repo root): npm run build && npm run audit:site
// Prints problems (exit code 1 if there are any), then notes: things a person should look at
// that aren't wrong by themselves.

import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { BANNED, bannedWording } from "./banned-wording.mjs";

const SITE = "https://flowstate.net.nz";
// In the sitemap but left out of llms.txt on purpose.
const NOT_IN_LLMS = new Set(["/privacy/"]);
// Pages that may show a price or percentage: blog posts are covered by check:posts (D45).
// The receptionist page is Jordan's first post at a non-/blog/ URL (D45); the calculator is D82.
const FIGURES_OK = (p) => p.startsWith("/blog/") || p === "/ai-receptionist-for-tradies/" || p === "/business-value-calculator/";

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘", ldquo: "“", rdquo: "”", ndash: "–", mdash: "—", hellip: "…", middot: "·" };
export const decode = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, h, d, n) =>
  h ? String.fromCodePoint(parseInt(h, 16)) : d ? String.fromCodePoint(+d) : ENTITIES[n.toLowerCase()] ?? m);
const squash = (s) => decode(s).replace(/\s+/g, " ").trim();

export function visibleText(html) {
  const body = html.slice(Math.max(0, html.search(/<body[\s>]/i)));
  // Inline tags close up, as they do on screen; every other tag separates words.
  return squash(body
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|noscript|template|svg)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/?(?:a|b|strong|em|i|span|code|mark|small|sup|sub)\b[^>]*>/gi, "")
    .replace(/<[^>]+>/g, " "));
}

export function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([\w:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)) out[m[1].toLowerCase()] = decode(m[2] ?? m[3]);
  return out;
}

const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0]));

export function parsePage(html) {
  const bare = html.replace(/<!--[\s\S]*?-->/g, "").replace(/<script\b(?![^>]*ld\+json)[\s\S]*?<\/script>/gi, "");
  const meta = tags(bare, "meta");
  const main = bare.match(/<main\b[\s\S]*<\/main>/i)?.[0] ?? "";
  const schema = [], schemaErrors = [];
  for (const m of bare.matchAll(/<script\b[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { schema.push(JSON.parse(m[1])); } catch (e) { schemaErrors.push(e.message); }
  }
  return {
    title: squash(bare.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? ""),
    description: meta.find((m) => m.name === "description")?.content?.trim() ?? "",
    noindex: meta.some((m) => m.name === "robots" && /noindex/i.test(m.content ?? "")),
    canonical: tags(bare, "link").find((l) => l.rel === "canonical")?.href ?? "",
    h1s: (bare.match(/<h1\b/gi) ?? []).length,
    ids: new Set([...bare.matchAll(/\s(?:id|name)="([^"]+)"/g)].map((m) => decode(m[1]))),
    links: tags(bare, "a").map((a) => a.href).filter(Boolean),
    mainLinks: tags(main, "a").map((a) => a.href).filter(Boolean),
    images: tags(bare, "img"),
    schema, schemaErrors,
    text: visibleText(html),
  };
}

/** Every object inside a JSON-LD block, nested ones included. */
export function nodes(value) {
  if (Array.isArray(value)) return value.flatMap(nodes);
  if (!value || typeof value !== "object") return [];
  return [value, ...Object.values(value).flatMap(nodes)];
}

/** Path and fragment of an internal link, or null for external, mail and phone links. */
export function internal(href, from) {
  let u;
  try { u = new URL(href, SITE + from); } catch { return null; }
  if (!/^https?:$/.test(u.protocol) || u.hostname.replace(/^www\./, "") !== new URL(SITE).hostname) return null;
  return { path: decodeURIComponent(u.pathname), hash: decodeURIComponent(u.hash.slice(1)) };
}

function walk(dir, base = "") {
  return readdirSync(join(dir, base), { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(dir, `${base}${d.name}/`) : d.name === "index.html" ? [`/${base}`] : []);
}

export function audit(out, banned = BANNED) {
  const problems = [], notes = [];
  const pages = new Map(walk(out).map((p) => [p, parsePage(readFileSync(join(out, p, "index.html"), "utf8"))]));
  const sitemapXml = readFileSync(join(out, "sitemap.xml"), "utf8");
  const entries = [...sitemapXml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((m) => ({
    loc: decode(m[1].match(/<loc>(.*?)<\/loc>/)?.[1] ?? ""), dated: /<lastmod>/.test(m[1]) }));
  const listed = entries.map((e) => e.loc.replace(SITE, ""));
  const rules = existsSync(join(out, "_redirects"))
    ? readFileSync(join(out, "_redirects"), "utf8").split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith("#")).map((l) => l.split(/\s+/)[0])
    : [];
  const redirected = (p) => rules.some((r) => r.endsWith("*") ? p.startsWith(r.slice(0, -1)) : r.replace(/\/$/, "") === p.replace(/\/$/, ""));
  const isFile = (p) => existsSync(join(out, p)) && statSync(join(out, p)).isFile();

  // Sitemap pages: reachable, indexable, one H1, own canonical, title and description.
  const titles = new Map(), descriptions = new Map(), inbound = new Map(listed.map((p) => [p, new Set()])), anywhere = new Set();
  for (const { loc, dated } of entries) {
    const path = loc.replace(SITE, ""), page = pages.get(path);
    if (!page) { problems.push(`${path}: in the sitemap but not built`); continue; }
    if (!dated) problems.push(`${path}: no lastmod in the sitemap (add it to src/lib/page-dates.ts)`);
    if (page.noindex) problems.push(`${path}: in the sitemap but noindex`);
    if (page.canonical !== loc) problems.push(`${path}: canonical is "${page.canonical || "missing"}"`);
    if (page.h1s !== 1) problems.push(`${path}: ${page.h1s} H1 headings`);
    if (!page.title) problems.push(`${path}: no title`); else titles.set(page.title, [...(titles.get(page.title) ?? []), path]);
    if (!page.description) problems.push(`${path}: no meta description`); else descriptions.set(page.description, [...(descriptions.get(page.description) ?? []), path]);
    if (/flowstate/i.test(page.text.replace(/\S*flowstate\.(?:net\.)?nz|\S+@\S+/gi, "")))
      problems.push(`${path}: "Flowstate" in visible text (D43)`);
    const dash = `${page.title} ${page.description} ${page.text}`.match(/.{0,25}[–—].{0,25}/);
    if (dash) problems.push(`${path}: em or en dash (D34): "${dash[0].trim()}"`);
    const figures = FIGURES_OK(path) ? [] : page.text.match(/(?:NZ)?\$\s?\d[\d,.]*k?|\d+(?:\.\d+)?\s?%/gi) ?? [];
    if (figures.length) problems.push(`${path}: price or percentage in visible text (D06): ${[...new Set(figures)].join(", ")}`);
  }
  for (const [what, map] of [["title", titles], ["description", descriptions]])
    for (const [value, where] of map) if (where.length > 1) problems.push(`same ${what} on ${where.join(", ")}: "${value}"`);

  for (const [path, page] of pages) {
    const where = inbound.has(path);
    if (!where && !page.noindex) notes.push(`${path}: indexable but not in the sitemap`);
    // Schema: parses, the name rule, and every FAQ question is on the page.
    for (const e of page.schemaErrors) problems.push(`${path}: JSON-LD doesn't parse: ${e}`);
    for (const n of nodes(page.schema)) {
      if (n["@id"] === `${SITE}/#organization` && n.name && n.name !== "Flow State") problems.push(`${path}: schema names the business "${n.name}" (D43)`);
      if (n["@type"] === "Question" && n.name && !page.text.toLowerCase().includes(squash(n.name).toLowerCase()))
        problems.push(`${path}: FAQ schema question isn't in the visible text: "${n.name}"`);
    }
    // Links and images.
    const seen = new Set();
    for (const href of page.links) {
      const to = internal(href, path);
      if (!to || seen.has(href)) continue;
      if (where && to.path !== path) anywhere.add(to.path);
      seen.add(href);
      const target = pages.get(to.path) ?? pages.get(`${to.path}/`);
      if (!target) {
        if (!isFile(to.path) && !redirected(to.path)) problems.push(`${path}: broken link to ${to.path}`);
        else if (redirected(to.path)) notes.push(`${path}: links to ${to.path}, which redirects`);
        continue;
      }
      if (!pages.has(to.path)) notes.push(`${path}: link to ${to.path} has no trailing slash, so it redirects`);
      if (to.hash && !target.ids.has(to.hash)) problems.push(`${path}: link to ${to.path}#${to.hash}, but nothing there has that id`);
    }
    for (const href of where ? page.mainLinks : []) {
      const to = internal(href, path);
      if (to && to.path !== path) inbound.get(to.path)?.add(path);
    }
    for (const img of page.images) {
      if (!("alt" in img)) problems.push(`${path}: image without alt: ${img.src}`);
      const to = img.src && !img.src.startsWith("data:") ? internal(img.src, path) : null;
      if (to && !isFile(to.path)) problems.push(`${path}: missing image ${to.path}`);
    }
  }

  // Wording that settled decisions took off the site.
  const llmsText = readFileSync(join(out, "llms.txt"), "utf8");
  const texts = new Map(listed.filter((p) => pages.has(p)).map((p) => {
    const { title, description, text } = pages.get(p);
    return [p, `${title}\n${description}\n${text}`];
  }));
  problems.push(...bannedWording(texts.set("llms.txt", llmsText), banned));

  // llms.txt against the sitemap, both ways.
  const llms = new Set([...llmsText.matchAll(/https:\/\/flowstate\.net\.nz(\/[^\s)\]>,"]*)?/g)].map((m) => (m[1] ?? "/").replace(/[.:;]+$/, "")));
  for (const p of listed) if (!llms.has(p) && !NOT_IN_LLMS.has(p)) problems.push(`llms.txt: missing ${p}`);
  for (const p of llms) if (!pages.has(p) && !isFile(p)) problems.push(`llms.txt: links to ${p}, which isn't built`);

  for (const p of listed) if (pages.has(p) && !anywhere.has(p)) problems.push(`${p}: no other sitemap page links to it`);
  for (const [p, from] of inbound) if (p !== "/" && from.size < 2 && anywhere.has(p))
    notes.push(`${p}: ${from.size ? `linked from the body of only one page (${[...from][0]})` : "linked only from the header or footer"}`);

  return { problems, notes, pages: pages.size, listed: listed.length };
}

if (process.argv[1]?.endsWith("audit-site.mjs")) {
  const out = process.argv[2] || "out";
  if (!existsSync(join(out, "sitemap.xml"))) {
    console.error(`No built site in ${out}/. Run npm run build first.`);
    process.exit(2);
  }
  const r = audit(out);
  console.log(`Checked ${r.pages} built pages, ${r.listed} of them in the sitemap.\n`);
  console.log(`## Problems (${r.problems.length})\n\n${r.problems.map((p) => `- ${p}`).join("\n") || "None."}\n`);
  console.log(`## Notes (${r.notes.length})\n\n${r.notes.map((p) => `- ${p}`).join("\n") || "None."}`);
  process.exitCode = r.problems.length ? 1 : 0;
}
