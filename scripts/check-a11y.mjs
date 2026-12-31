// Accessibility check: runs axe-core over every page of the built site.
// Usage: npm run build && npm run check:a11y            (all sitemap pages)
//        npm run check:a11y -- /contact/ /services/     (only these)
// Tests WCAG 2.2 A and AA rules at phone and desktop width. Exits 1 on any problem.
// axe finds only part of what matters: keyboard use and wording still need a person.
import { createServer } from "node:http";
import { existsSync, readFileSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { extname, join, normalize, sep } from "node:path";
import { pathToFileURL } from "node:url";

const OUT = join(process.cwd(), "out");
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const SIZES = { phone: { width: 375, height: 812 }, desktop: { width: 1280, height: 900 } };
const TYPES = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".avif": "image/avif", ".woff2": "font/woff2",
  ".json": "application/json", ".txt": "text/plain", ".mp4": "video/mp4", ".ico": "image/x-icon",
};

export function sitemapPaths(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
}

/** One line per rule and element, with the pages and sizes it was seen on. */
export function groupFindings(results) {
  const groups = new Map();
  for (const { path, size, violations } of results) {
    for (const v of violations) {
      for (const node of v.nodes) {
        const key = `${v.id}\n${node.html}`;
        if (!groups.has(key)) {
          groups.set(key, { rule: v.id, impact: v.impact, help: v.help, html: node.html, why: node.why, seen: new Set() });
        }
        groups.get(key).seen.add(`${path} (${size})`);
      }
    }
  }
  return [...groups.values()].sort((a, b) => b.seen.size - a.seen.size);
}

function serve() {
  const server = createServer((req, res) => {
    const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
    let file = normalize(join(OUT, path));
    if (file !== OUT && !file.startsWith(OUT + sep)) return res.writeHead(403).end();
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { "content-type": TYPES[extname(file)] ?? "application/octet-stream" });
    res.end(readFileSync(file));
  });
  return new Promise((done) => server.listen(0, "127.0.0.1", () => done(server)));
}

async function main() {
  if (!existsSync(join(OUT, "sitemap.xml"))) throw new Error("No out/ folder. Run `npm run build` first.");
  const asked = process.argv.slice(2);
  const paths = asked.length ? asked : sitemapPaths(readFileSync(join(OUT, "sitemap.xml"), "utf8"));
  const { chromium } = await import("playwright");
  const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}`;
  // The installed Chrome, so nobody has to download Playwright's own browser.
  const browser = await chromium.launch({ channel: "chrome" });
  const jobs = paths.flatMap((path) => Object.keys(SIZES).map((size) => ({ path, size })));
  const results = [];
  const failed = [];

  async function worker() {
    for (let job = jobs.shift(); job; job = jobs.shift()) {
      const context = await browser.newContext({ viewport: SIZES[job.size], reducedMotion: "reduce" });
      try {
        // Only the local copy is loaded: no analytics, ads or other outside requests.
        await context.route((url) => url.origin !== base, (route) => route.abort());
        const page = await context.newPage();
        const response = await page.goto(base + job.path, { waitUntil: "load" });
        if (response.status() !== 200) throw new Error(`HTTP ${response.status()}`);
        await page.waitForTimeout(300);
        await page.evaluate(axe);
        const violations = await page.evaluate(async (tags) => {
          const run = await window.axe.run(document, { runOnly: tags, resultTypes: ["violations"] });
          return run.violations.map(({ id, impact, help, nodes }) => ({
            id, impact, help,
            nodes: nodes.map((n) => ({ html: n.html.slice(0, 220), why: n.failureSummary.split("\n")[1]?.trim() ?? "" })),
          }));
        }, TAGS);
        results.push({ ...job, violations });
      } catch (error) {
        failed.push(`${job.path} (${job.size}): ${error.message.split("\n")[0]}`);
      } finally {
        await context.close();
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, worker));
  await browser.close();
  server.close();

  const groups = groupFindings(results);
  for (const g of groups) {
    const seen = [...g.seen].sort();
    console.log(`\n${g.impact}: ${g.rule}: ${g.help}\n  ${g.html}\n  ${g.why}`);
    console.log(`  on ${seen.slice(0, 4).join(", ")}${seen.length > 4 ? ` and ${seen.length - 4} more` : ""}`);
  }
  for (const line of failed) console.log(`\nnot checked: ${line}`);
  console.log(`\n${paths.length} pages, ${results.length} checks, ${groups.length} problems, ${failed.length} not checked.`);
  process.exitCode = groups.length || failed.length ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main();
