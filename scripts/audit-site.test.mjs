import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { audit } from "./audit-site.mjs";

const SITE = "https://flowstate.net.nz";
const page = (path, body, head = "") =>
  `<html><head><title>Title ${path}</title><meta name="description" content="About ${path}"/><link rel="canonical" href="${SITE}${path}"/>${head}</head><body><main>${body}</main></body></html>`;

/** A clean two-page site; `change` edits the files before the audit. */
function run(t, change = () => {}) {
  const files = {
    "index.html": page("/", '<h1>Home</h1><a href="/a/#top">A</a>'),
    "a/index.html": page("/a/", '<h1 id="top">A</h1><a href="/">Home</a><p>Not flowstate.nz. Mail hi@flowstate.net.nz</p>'),
    "sitemap.xml": ["/", "/a/"].map((p) => `<url><loc>${SITE}${p}</loc><lastmod>2026-12-17</lastmod></url>`).join(""),
    "llms.txt": `- ${SITE}/\n- [A](${SITE}/a/)`,
  };
  change(files);
  const dir = mkdtempSync(join(tmpdir(), "audit-site-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [name, text] of Object.entries(files)) {
    mkdirSync(join(dir, name, ".."), { recursive: true });
    writeFileSync(join(dir, name), text);
  }
  return audit(dir, [{ decision: "D41", pattern: /trains the team/i, instead: "x" }]).problems;
}

test("a clean site has no problems", (t) => assert.deepEqual(run(t), []));

const swap = (file, from, to) => (files) => {
  assert.ok(files[file].includes(from));
  files[file] = files[file].replace(from, to);
};
for (const [name, change, expected] of [
  ["second H1", swap("a/index.html", "<p>", "<h1>B</h1><p>"), /\/a\/: 2 H1/],
  ["noindex", swap("a/index.html", "</head>", '<meta name="robots" content="noindex"/></head>'), /noindex/],
  ["wrong canonical", swap("a/index.html", `${SITE}/a/`, `${SITE}/b/`), /canonical/],
  ["one-word brand name", swap("a/index.html", "<p>", "<p>Flowstate builds. "), /D43/],
  ["percentage", swap("a/index.html", "<p>", "<p>Save 20%. "), /D06.*20%/],
  ["dash", swap("a/index.html", "<p>", "<p>Quotes \u2014 fast. "), /D34/],
  ["dash in the title", swap("a/index.html", "Title /a/", "A \u2013 B"), /D34/],
  ["banned wording", swap("a/index.html", "<p>", "<p>It trains the team. "), /\/a\/: "trains the team".*D41/],
  ["banned wording in llms.txt", swap("llms.txt", "[A]", "[trains the team]"), /llms.txt: "trains the team".*D41/],
  ["broken link", swap("a/index.html", 'href="/"', 'href="/gone/"'), /broken link to \/gone\//],
  ["missing anchor", swap("index.html", "#top", "#nope"), /nothing there has that id/],
  ["orphan page", swap("index.html", '<a href="/a/#top">A</a>', ""), /\/a\/: no other sitemap page links to it/],
  ["missing image and alt", swap("a/index.html", "<p>", '<img src="/x.jpg"/><p>'), /image without alt[\s\S]*missing image/],
  ["bad schema", swap("a/index.html", "</head>", '<script type="application/ld+json">{oops</script></head>'), /JSON-LD doesn't parse/],
  ["hidden FAQ question", swap("a/index.html", "</head>", '<script type="application/ld+json">{"@type":"Question","name":"Why?"}</script></head>'), /FAQ schema question/],
  ["no lastmod", swap("sitemap.xml", "<lastmod>2026-12-17</lastmod>", ""), /no lastmod/],
  ["page missing from llms.txt", swap("llms.txt", `- [A](${SITE}/a/)`, ""), /llms.txt: missing \/a\//],
  ["dead link in llms.txt", swap("llms.txt", "/a/)", "/a/) /gone/ " + SITE + "/gone/"), /llms.txt: links to \/gone\//],
]) test(`reports: ${name}`, (t) => assert.match(run(t, change).join("\n"), expected));
