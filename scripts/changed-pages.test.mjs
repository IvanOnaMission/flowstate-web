import assert from "node:assert/strict";
import { createServer } from "node:http";
import test from "node:test";
import { changedWords, compare, pageLines } from "./changed-pages.mjs";

const page = (main, title = "T") =>
  `<html><head><title>${title}</title><meta name="description" content="About"/></head><body><header>Menu</header><main>${main}</main><footer>Foot</footer></body></html>`;

test("reads the title, description and main text only", () => {
  assert.deepEqual(pageLines(page("<h1>Tom &amp; <b>Jo</b></h1><script>x</script><p>Hi</p>")), ["T", "About", "Tom & Jo", "Hi"]);
});

test("counts added and removed words, ignoring moves and the footer", () => {
  assert.deepEqual(changedWords(page("<p>one two</p><p>three</p>"), page("<p>three</p><p>one two</p>").replace("Foot", "Other")), { added: 0, removed: 0 });
  assert.deepEqual(changedWords(page("<p>one two</p>"), page("<p>one two three</p>")), { added: 3, removed: 2 });
  assert.deepEqual(changedWords(page("", "Old"), page("", "New name")), { added: 2, removed: 1 });
});

async function serve(t, files) {
  const server = createServer((req, res) => {
    const body = files[req.url];
    if (typeof body === "number") return res.writeHead(body).end();
    res.writeHead(body === undefined ? 404 : 200).end(body);
  });
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => server.close());
  return `http://127.0.0.1:${server.address().port}`;
}
const map = (...paths) => paths.map((p) => `<loc>https://flowstate.net.nz${p}</loc>`).join("");

test("lists changed, new and gone pages, most changed first", async (t) => {
  const a = await serve(t, { "/sitemap.xml": map("/", "/same/", "/old/"), "/": page("a b c d e"), "/same/": page("s"), "/old/": page("x") });
  const b = await serve(t, { "/sitemap.xml": map("/", "/same/", "/new/"), "/": page("f g h i j"), "/same/": page("s"), "/new/": page("n") });
  const { total, changed } = await compare(a, b);
  assert.equal(total, 4);
  assert.deepEqual(changed.map((r) => [r.kind, r.path]), [["changed", "/"], ["new", "/new/"], ["gone", "/old/"]]);
});

test("a server error stops the run instead of looking like a removed page", async (t) => {
  const a = await serve(t, { "/sitemap.xml": map("/"), "/": page("a") });
  const b = await serve(t, { "/sitemap.xml": map("/"), "/": 503 });
  await assert.rejects(compare(a, b), /returned 503/);
});
