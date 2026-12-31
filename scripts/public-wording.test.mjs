import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { wordingChanges } from "./public-wording.mjs";

const base = {
  "out/sitemap.xml": "<urlset/>",
  "out/index.html": '<html><head><title>Home</title><meta name="description" content="About us"/><link href="/_next/a1.css"/></head><body><header>Menu</header><main><h1 class="big">We <b>build</b></h1><img src="/a.jpg" alt="A van"/></main><script>self.__next_f.push([1,"chunk a1 text"])</script><script>show("Thanks for that")</script></body></html>',
  "out/_next/static/app.js": 'const e=/["\']/;f("Send your answers");',
  "out/about/index.txt": '1:"$Sreact.fragment"',
  "out/about/__next._tree.txt": ':HL["/a1.css"]',
  "out/about/__next.about/__PAGE__.txt": "chunk a1",
  "out/llms.txt": "- Home",
  "out/a.jpg": "photo",
  "netlify/lib/messages.mjs": "// a note\nexport const hi = (n) => `Hi ${n}, thanks for asking`;",
};
function changes(t, change = {}) {
  const dir = mkdtempSync(join(tmpdir(), "wording-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  for (const [side, files] of [["old", base], ["new", { ...base, ...change }]])
    for (const [name, text] of Object.entries(files)) {
      if (text === null) continue;
      mkdirSync(join(dir, side, name, ".."), { recursive: true });
      writeFileSync(join(dir, side, name), text);
    }
  return wordingChanges(join(dir, "old"), join(dir, "new")).join("\n");
}
const html = (from, to) => { assert.ok(base["out/index.html"].includes(from)); return { "out/index.html": base["out/index.html"].replace(from, to) }; };

for (const [name, change] of [
  ["nothing", {}],
  ["class and stylesheet names", { ...html('class="big"', 'class="huge"'), ...html("a1.css", "b2.css") }],
  ["Next.js data scripts", html("chunk a1 text", "chunk b2 text")],
  ["Next.js data files", { "out/about/index.txt": '2:"$Sreact.other thing"', "out/about/__next.about/__PAGE__.txt": "chunk b2", "out/about/__next._tree.txt": ':HL["/b2.css"]' }],
  ["code and comments", { "out/_next/static/app.js": null, "out/_next/static/app2.js": 'const z=/["\']/;g("Send your answers");', "netlify/lib/messages.mjs": base["netlify/lib/messages.mjs"].replace("a note", "another note") }],
]) test(`not wording: ${name}`, (t) => assert.equal(changes(t, change), ""));

for (const [name, change, expected] of [
  ["body text", html("build", "make"), /changed: index\.html/],
  ["header text", html("Menu", "Pages"), /changed: index\.html/],
  ["title", html("<title>Home", "<title>Start"), /changed: index\.html/],
  ["description", html("About us", "About you"), /changed: index\.html/],
  ["alt text", html("A van", "A ute"), /changed: index\.html/],
  ["text in an inline script", html("Thanks for that", "Cheers for that"), /added: "Cheers for that"/],
  ["text in a script file, after a quote inside a regular expression", { "out/_next/static/app.js": 'const e=/["\']/;f("Post your answers");' }, /added: "Post your answers"/],
  ["llms.txt", { "out/llms.txt": "- Start" }, /changed: llms\.txt/],
  ["a new page", { "out/new/index.html": "<body>Hi</body>" }, /new: new\/index\.html/],
  ["a removed page", { "out/index.html": null }, /gone: index\.html/],
  ["a swapped photo", { "out/a.jpg": "other" }, /changed: a\.jpg/],
  ["a message to a lead", { "netlify/lib/messages.mjs": base["netlify/lib/messages.mjs"].replace("asking", "calling") }, /added: ", thanks for calling"/],
]) test(`wording: ${name}`, (t) => assert.match(changes(t, change), expected));

test("no built site is an error, never a pass", (t) => assert.throws(() => changes(t, { "out/sitemap.xml": null }), /no built site/));
