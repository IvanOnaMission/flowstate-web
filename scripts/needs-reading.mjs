// Says whether Johan has to read a pull request before it merges (D87). He does when it changes
// words or pictures the public sees, or the rules and checks themselves (PROTECTED below).
// Usage: node scripts/needs-reading.mjs <old repo folder> <new repo folder>, both already built.
// Exits 1 when he has to, 0 when he doesn't, 2 when it can't tell.
//
// Compares, in the built site: each page's visible text, title, meta tags, alt text, labels, schema
// and picture addresses (stylesheets too); every piece of text inside scripts, in order (quiz answers, messages after
// a click); text files; and pictures, PDFs and videos. Also the text in the server code that messages
// leads. It leans towards "read it": restyling a script component counts, because its class names are
// text too. It doesn't see link targets, layout, plain numbers in script code, or text a page hands
// to a script without showing it at first.

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { decode } from "./audit-site.mjs";

// Next.js's own copy of each page's data, beside its index.html. The page itself is compared.
const NEXT_DATA = /(?:^|\/)(?:index\.txt$|__next)/;
const PROTECTED = [".github/", ".claude/", "scripts/", "AGENTS.md", "CLAUDE.md", "docs/decisions.md", "eslint.config.mjs", "package.json", "src/lib/post-rules.ts"];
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
    const picture = /^<(?:img|source|video|iframe)\b/i.test(tag);
    for (const m of tag.matchAll(/\s([\w-]+)=(?:"([^"]*)"|'([^']*)')/g)) {
      const name = m[1].toLowerCase();
      if (/^(?:alt|title|placeholder|aria-label|value)$/.test(name) || (meta && name === "content") || (picture && /^(?:src|srcset|poster)$/.test(name)))
        out.push(clean(m[2] ?? m[3]));
    }
  }
  out.push(...body.replace(/<\/?(?:a|b|strong|em|i|span|code|mark|small|sup|sub)\b[^>]*>/gi, "").split(/<[^>]+>/).map(clean));
  return out.filter(Boolean);
}

/** Every string in a script, in order. Names of built files are left out: they change on every build. */
const parsed = new Map(); // the two copies share most scripts, so each is read once
export function scriptText(code) {
  if (parsed.has(code)) return parsed.get(code);
  const out = [];
  parsed.set(code, out);
  const visit = (node) => {
    if (ts.isStringLiteralLike(node) || ts.isTemplateHead(node) || ts.isTemplateMiddleOrTemplateTail(node)) {
      const s = node.text.replace(/\s+/g, " ").trim();
      if (s && !/^(?:\/?_next\/)?static\/chunks\/\S+$/.test(s)) out.push(s);
    }
    ts.forEachChild(node, visit);
  };
  visit(ts.createSourceFile("x.js", code, ts.ScriptTarget.Latest, false, ts.ScriptKind.JS));
  return out;
}

const walk = (root, dir = "") => !existsSync(join(root, dir)) ? [] : readdirSync(join(root, dir), { withFileTypes: true })
  .flatMap((d) => d.name === "node_modules" ? [] : d.isDirectory() ? walk(root, `${dir}${d.name}/`) : [`${dir}${d.name}`]);

/** Pictures and text set in styles: url(...) except fonts and built-in shapes, and content: "...". */
export const styleItems = (css) => [...decode(css).matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)|\bcontent:\s*(?:"([^"]+)"|'([^']+)')/gi)]
  .map((m) => (m[1] ?? m[2] ?? m[3]).trim()).filter((s) => s && !/^(?:data:|#)|\.woff2?/i.test(s));

/** Everything public in one copy of the repo: a value per page or file, and the text of each script. */
export function snapshot(repo) {
  const out = join(repo, "out");
  if (!existsSync(join(out, "sitemap.xml"))) throw new Error(`${out} has no built site; run npm run build there first`);
  const items = new Map(), scripts = [], styles = new Set();
  const addScript = (code) => { const text = scriptText(code); if (text.length) scripts.push(text); };
  for (const f of walk(out)) {
    const ext = extname(f), read = () => readFileSync(join(out, f), "utf8");
    if (ext === ".html") {
      const html = read();
      const styled = [...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>|\sstyle="([^"]*)"/gi)].flatMap((m) => styleItems(m[1] ?? m[2]));
      items.set(f, [...wording(html), ...styled].join("\n"));
      // Next.js repeats the page's own text in its data scripts; every other inline script counts.
      for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi))
        if (!/ld\+json/.test(m[1]) && !m[2].includes("__next_f")) addScript(m[2]);
    } else if (ext === ".js") addScript(read());
    else if (ext === ".css") for (const s of styleItems(read())) styles.add(s);
    else if (ext === ".txt") { if (!NEXT_DATA.test(f)) items.set(f, read().replace(/\r/g, "")); }
    else if (![".xml", ".woff2", ""].includes(ext))
      items.set(f, createHash("sha256").update(readFileSync(join(out, f))).digest("hex"));
  }
  for (const dir of SERVER) for (const f of walk(join(repo, dir)))
    if (/\.(?:m?js|ts|gs)$/.test(f) && !/\.test\./.test(f)) addScript(readFileSync(join(repo, dir, f), "utf8"));
  items.set("pictures and text set in stylesheets", [...styles].sort().join("\n"));
  return { items, scripts };
}

export function wordingChanges(oldRepo, newRepo) {
  const a = snapshot(oldRepo), b = snapshot(newRepo), changes = [];
  for (const f of new Set([...a.items.keys(), ...b.items.keys()])) {
    if (a.items.get(f) === b.items.get(f)) continue;
    changes.push(`${!a.items.has(f) ? "new" : !b.items.has(f) ? "gone" : "changed"}: ${f}`);
  }
  // Scripts are matched by their text, not their file name, which changes with the code.
  const count = new Map(), key = (s) => s.join("\n");
  for (const s of a.scripts) count.set(key(s), (count.get(key(s)) ?? 0) - 1);
  for (const s of b.scripts) count.set(key(s), (count.get(key(s)) ?? 0) + 1);
  if ([...count.values()].some(Boolean)) {
    const was = new Set(a.scripts.flat()), is = new Set(b.scripts.flat()), before = changes.length;
    for (const s of is) if (!was.has(s)) changes.push(`script text added: "${s.slice(0, 120)}"`);
    for (const s of was) if (!is.has(s)) changes.push(`script text removed: "${s.slice(0, 120)}"`);
    if (changes.length === before) changes.push("script text moved, or used in a different number of places");
  }
  return changes;
}

/** Changed files among the rules and checks. Line endings don't count. */
export function protectedChanges(oldRepo, newRepo) {
  const list = (repo) => new Map(PROTECTED.flatMap((p) => p.endsWith("/") ? walk(repo, p) : existsSync(join(repo, p)) ? [p] : [])
    .map((f) => [f, readFileSync(join(repo, f), "latin1").replace(/\r/g, "")]));
  const a = list(oldRepo), b = list(newRepo);
  return [...new Set([...a.keys(), ...b.keys()])].filter((f) => a.get(f) !== b.get(f)).map((f) => `rule or check changed: ${f}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [oldRepo, newRepo] = process.argv.slice(2);
  try {
    if (!oldRepo || !newRepo) throw new Error("Usage: node scripts/needs-reading.mjs <old repo folder> <new repo folder>");
    const changes = [...protectedChanges(oldRepo, newRepo), ...wordingChanges(oldRepo, newRepo)];
    console.log(changes.length
      ? `Johan reads this pull request before it merges:\n${changes.map((c) => `- ${c}`).join("\n")}`
      : "No public wording, picture, rule or check changed. This can merge once the other checks pass.");
    process.exitCode = changes.length ? 1 : 0;
  } catch (e) {
    console.error(`Can't tell whether this needs reading: ${e.message}`);
    process.exitCode = 2;
  }
}
