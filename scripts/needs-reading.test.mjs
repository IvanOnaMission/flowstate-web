import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { protectedChanges, wordingChanges } from "./needs-reading.mjs";

const base = {
  "out/sitemap.xml": "<urlset/>",
  "out/index.html": '<html><head><title>Home</title><meta name="description" content="About us"/><link href="/_next/a1.css"/></head><body><header>Menu</header><main><h1 class="big">We <b>build</b></h1><img src="/a.jpg" alt="A van"/></main><script>self.__next_f.push([1,"chunk a1 text"])</script><script>show("Thanks for that")</script></body></html>',
  "out/_next/static/app.js": 'const e=/["\']/;f("Send your answers",["$10M+","5 hours","2–3","free"],"/a.jpg","static/chunks/a1.js");',
  "out/about/index.txt": '1:"$Sreact.fragment"',
  "out/about/__next._tree.txt": ':HL["/a1.css"]',
  "out/about/__next.about/__PAGE__.txt": "chunk a1",
  "out/_next/static/a1.css": '.b{color:red;background:url("/bg.webp")}.c:before{content:"New"}@font-face{src:url(/f1.woff2)}',
  "out/llms.txt": "- Home",
  "out/a.jpg": "photo",
  "netlify/lib/messages.mjs": "// a note\nexport const hi = (n) => `Hi ${n}, thanks for asking`;",
};
function changes(t, change = {}, compare = wordingChanges) {
  const dir = mkdtempSync(join(tmpdir(), "wording-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [side, files] of [["old", base], ["new", { ...base, ...change }]])
    for (const [name, text] of Object.entries(files)) {
      if (text === null) continue;
      mkdirSync(join(dir, side, name, ".."), { recursive: true });
      writeFileSync(join(dir, side, name), text);
    }
  return compare(join(dir, "old"), join(dir, "new")).join("\n");
}
const html = (from, to) => { assert.ok(base["out/index.html"].includes(from)); return { "out/index.html": base["out/index.html"].replace(from, to) }; };

for (const [name, change] of [
  ["nothing", {}],
  ["class and stylesheet names", { ...html('class="big"', 'class="huge"'), ...html("a1.css", "b2.css") }],
  ["Next.js data scripts", html("chunk a1 text", "chunk b2 text")],
  ["Next.js data files", { "out/about/index.txt": '2:"$Sreact.other thing"', "out/about/__next.about/__PAGE__.txt": "chunk b2", "out/about/__next._tree.txt": ':HL["/b2.css"]' }],
  ["colours, fonts and the stylesheet's name", { "out/_next/static/a1.css": null, "out/_next/static/b2.css": base["out/_next/static/a1.css"].replace("red", "blue").replace("f1", "f2") }],
  ["code and comments", { "out/_next/static/app.js": null, "out/_next/static/app2.js": 'const z=/["\']/;g("Send your answers",["$10M+","5 hours","2–3","free"],"/a.jpg","static/chunks/b2.js");', "netlify/lib/messages.mjs": base["netlify/lib/messages.mjs"].replace("a note", "another note") }],
]) test(`not wording: ${name}`, (t) => assert.equal(changes(t, change), ""));

for (const [name, change, expected] of [
  ["body text", html("build", "make"), /changed: index\.html/],
  ["header text", html("Menu", "Pages"), /changed: index\.html/],
  ["title", html("<title>Home", "<title>Start"), /changed: index\.html/],
  ["description", html("About us", "About you"), /changed: index\.html/],
  ["alt text", html("A van", "A ute"), /changed: index\.html/],
  ["text in an inline script", html("Thanks for that", "Cheers for that"), /added: "Cheers for that"/],
  ["text in a script file, after a quote inside a regular expression", { "out/_next/static/app.js": 'const e=/["\']/;f("Post your answers");' }, /added: "Post your answers"/],
  ...[["$10M+", "$12M+"], ["5 hours", "8 hours"], ["2–3", "2–4"], ["free", "cheap"], ["/a.jpg", "/b.jpg"]].map(([from, to]) =>
    [`"${from}" to "${to}" in a script`, { "out/_next/static/app.js": base["out/_next/static/app.js"].replace(from, to) }, new RegExp(`added: "${to.replace(/[$+]/g, "\\$&")}"`)]),
  ["script text in another order", { "out/_next/static/app.js": base["out/_next/static/app.js"].replace('"$10M+","5 hours"', '"5 hours","$10M+"') }, /script text moved/],
  ["another picture with the same alt", html('src="/a.jpg"', 'src="/b.jpg"'), /changed: index\.html/],
  ["a background picture in a stylesheet", { "out/_next/static/a1.css": base["out/_next/static/a1.css"].replace("/bg.", "/bg2.") }, /changed: pictures and text set in stylesheets/],
  ["text in a stylesheet", { "out/_next/static/a1.css": base["out/_next/static/a1.css"].replace("New", "Old") }, /changed: pictures and text set in stylesheets/],
  ["a background picture in a style attribute", html("<h1 ", '<h1 style="background:url(&quot;/c.webp&quot;)" '), /changed: index\.html/],
  ["a video's poster", html("<h1 ", '<video poster="/p.jpg"></video><h1 '), /changed: index\.html/],
  ["single-quoted alt text", html('alt="A van"', "alt='A ute'"), /changed: index\.html/],
  ["llms.txt", { "out/llms.txt": "- Start" }, /changed: llms\.txt/],
  ["a new page", { "out/new/index.html": "<body>Hi</body>" }, /new: new\/index\.html/],
  ["a removed page", { "out/index.html": null }, /gone: index\.html/],
  ["a swapped photo", { "out/a.jpg": "other" }, /changed: a\.jpg/],
  ["a message to a lead", { "netlify/lib/messages.mjs": base["netlify/lib/messages.mjs"].replace("asking", "calling") }, /added: ", thanks for calling"/],
]) test(`wording: ${name}`, (t) => assert.match(changes(t, change), expected));

test("no built site is an error, never a pass", (t) => assert.throws(() => changes(t, { "out/sitemap.xml": null }), /no built site/));

test("a changed check, rule or decision needs reading; other docs and code don't", (t) => {
  assert.equal(changes(t, { "docs/status.md": "x", "src/lib/a.ts": "x" }, protectedChanges), "");
  for (const f of ["scripts/banned-wording.mjs", "AGENTS.md", "docs/decisions.md", ".github/workflows/tests.yml", "src/lib/post-rules.ts"])
    assert.equal(changes(t, { [f]: "x" }, protectedChanges), `rule or check changed: ${f}`);
});
