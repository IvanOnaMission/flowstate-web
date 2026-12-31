// Says whether a change alters words or pictures the public sees.
// Pull requests that don't can merge on green checks; the rest wait for Johan to read them.
// Usage: node scripts/public-wording.mjs <old repo folder> <new repo folder>, both already built.
// Exits 1 when something changed, 0 when nothing did, 2 when it can't tell.
//
// Compares, in the built site: each page's visible text, title, meta tags, alt text, labels and
// schema; text inside scripts (quiz questions, messages after a click); text files; and pictures,
// PDFs and videos. Also the text in the server code that messages leads. It leans towards
// "changed": a restyled script component can count. It doesn't look at link targets or layout.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { decode } from "./audit-site.mjs";

// Next.js's own copy of each page's data, beside its index.html. The page itself is compared.
const NEXT_DATA = /(?:^|\/)(?:index\.txt$|__next)/;
const SERVER = ["netlify", "audit-backend", "supabase"];
const clean = (s) => decode(s).replace(/\s+/g, " ").trim();

/** Every piece of wording in a page, in order. */
export function wording(html) {
  const bare = html.replace(/<!--[\s\S]*?-->/g, "");
  const out = [];
  for (const m of bare.matchAll(/<script\b[^>]*ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) out.push(clean(m[1]));
  const body = bare.replace(/<(script|style|template)\b[\s\S]*?<\/\1>/gi, " ");
  for (const [tag] of body.matchAll(/<[a-z][^>]*>/gi)) {
    const meta = /^<meta\b/i.test(tag);
    if (meta && /name="(?:viewport|next-size-adjust|theme-color)"/i.test(tag)) continue;
    for (const m of tag.matchAll(/\s(alt|title|placeholder|aria-label|value|content)="([^"]*)"/gi))
      if (m[1].toLowerCase() !== "content" || meta) out.push(clean(m[2]));
  }
  out.push(...body.replace(/<\/?(?:a|b|strong|em|i|span|code|mark|small|sup|sub)\b[^>]*>/gi, "").split(/<[^>]+>/).map(clean));
  return out.filter(Boolean);
}

/** Text a script could show: string and template pieces with two words, or starting like a sentence. */
const parsed = new Map(); // the two copies share most scripts, so each is read once
export function scriptWording(code) {
  if (parsed.has(code)) return parsed.get(code);
  const out = new Set();
  parsed.set(code, out);
  const visit = (node) => {
    if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) {
      const s = node.text.replace(/\s+/g, " ").trim();
      if (/\p{L}\S* \S*[\p{L}\d]/u.test(s) || /^\p{Lu}\p{Ll}/u.test(s)) out.add(s);
    }
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile("x.js", code, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS));
  return out;
}

const walk = (root, dir = "") => !existsSync(join(root, dir)) ? [] : readdirSync(join(root, dir), { withFileTypes: true })
  .flatMap((d) => d.name === "node_modules" ? [] : d.isDirectory() ? walk(root, `${dir}${d.name}/`) : [`${dir}${d.name}`]);

/** Everything public in one copy of the repo: a value per page or file, and all script text. */
export function snapshot(repo) {
  const out = join(repo, "out");
  if (!existsSync(join(out, "sitemap.xml"))) throw new Error(`${out} has no built site; run npm run build there first`);
  const items = new Map(), scripts = new Set();
  const addScript = (code) => { for (const s of scriptWording(code)) scripts.add(s); };
  for (const f of walk(out)) {
    const ext = extname(f), read = () => readFileSync(join(out, f), "utf8");
    if (ext === ".html") {
      const html = read();
      items.set(f, wording(html).join("\n"));
      // Next.js repeats the page's own text in its data scripts; every other inline script counts.
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))
        if (!/ld\+json/.test(m[1]) && !m[2].includes("__next_f")) addScript(m[2]);
    } else if (ext === ".js") addScript(read());
    else if (ext === ".txt") { if (!NEXT_DATA.test(f)) items.set(f, read().replace(/\r/g, "")); }
    else if (![".css", ".xml", ".woff2", ""].includes(ext))
      items.set(f, createHash("sha256").update(readFileSync(join(out, f))).digest("hex"));
  }
  for (const dir of SERVER) for (const f of walk(join(repo, dir)))
    if (/\.(?:m?js|ts|gs)$/.test(f) && !/\.test\./.test(f)) addScript(readFileSync(join(repo, dir, f), "utf8"));
  return { items, scripts };
}

export function wordingChanges(oldRepo, newRepo) {
  const a = snapshot(oldRepo), b = snapshot(newRepo), changes = [];
  for (const f of new Set([...a.items.keys(), ...b.items.keys()])) {
    if (a.items.get(f) === b.items.get(f)) continue;
    changes.push(`${!a.items.has(f) ? "new" : !b.items.has(f) ? "gone" : "changed"}: ${f}`);
  }
  for (const s of b.scripts) if (!a.scripts.has(s)) changes.push(`script text added: "${s.slice(0, 120)}"`);
  for (const s of a.scripts) if (!b.scripts.has(s)) changes.push(`script text removed: "${s.slice(0, 120)}"`);
  return changes;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [oldRepo, newRepo] = process.argv.slice(2);
  try {
    if (!oldRepo || !newRepo) throw new Error("Usage: node scripts/public-wording.mjs <old repo folder> <new repo folder>");
    const changes = wordingChanges(oldRepo, newRepo);
    console.log(changes.length
      ? `Public wording or pictures changed, so Johan reads this pull request before it merges:\n${changes.map((c) => `- ${c}`).join("\n")}`
      : "No public wording or picture changed. This can merge once the other checks pass.");
    process.exitCode = changes.length ? 1 : 0;
  } catch (e) {
    console.error(`Can't tell whether wording changed: ${e.message}`);
    process.exitCode = 2;
  }
}
