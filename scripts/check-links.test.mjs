import { test } from "node:test";
import assert from "node:assert/strict";
import { checkAll, checkLink, collect, externalLinks, report } from "./check-links.mjs";

const sleep = async () => {};
const res = (status, location) => new Response(null, { status: status === 999 ? 200 : status, headers: location ? { location } : {} });
// A Response can't be built with status 999, so fake that one.
const fake = (routes) => async (url) => {
  const r = routes[url];
  if (r instanceof Error) throw r;
  const [status, location] = Array.isArray(r) ? r : [r];
  return status === 999 ? { status, headers: new Headers() } : res(status, location);
};
const netError = (code) => Object.assign(new TypeError("fetch failed"), { cause: { code } });
const check = (routes, url = "https://a.test/page") => checkLink(url, { fetchFn: fake(routes), sleep });

test("externalLinks takes <a> links to other hosts, once each, without fragments", () => {
  const html = `<a href="/about/">a</a><a href="https://www.flowstate.net.nz/x">b</a><a href="mailto:x@y.test">c</a>
    <a class="c" href="https://a.test/p?q=1&amp;r=2#top">d</a><a href="https://a.test/p?q=1&amp;r=2">e</a>
    <!-- <a href="https://hidden.test/">f</a> --><script>"<a href='https://js.test/'>"</script><link href="https://css.test/x">`;
  assert.deepEqual(externalLinks(html, "https://flowstate.net.nz/", new Set(["flowstate.net.nz"])), ["https://a.test/p?q=1&r=2"]);
});

test("404, 410 and an unknown host are dead", async () => {
  for (const r of [404, 410, netError("ENOTFOUND")])
    assert.equal((await check({ "https://a.test/page": r })).kind, "dead");
});

test("refusals, server errors and timeouts are unclear, never dead", async () => {
  const timeout = Object.assign(new Error("timeout"), { name: "TimeoutError" });
  for (const r of [401, 403, 429, 999, 500, 503, timeout, netError("EAI_AGAIN"), netError("ECONNRESET")])
    assert.equal((await check({ "https://a.test/page": r })).kind, "unclear", String(r));
});

test("retries once after a server error", async () => {
  let calls = 0;
  const result = await checkLink("https://a.test/page", { fetchFn: async () => res(++calls === 1 ? 503 : 200), sleep });
  assert.equal(result.kind, "ok");
  assert.equal(calls, 2);
});

test("a permanent redirect to another page is moved; a home page is named", async () => {
  const result = await check({ "https://a.test/page": [301, "/"], "https://a.test/": 200 });
  assert.equal(result.kind, "moved");
  assert.match(result.detail, /a home page/);
});

test("temporary redirects, https, www and trailing slashes are not moves", async () => {
  assert.equal((await check({ "https://a.test/page": [302, "/login"], "https://a.test/login": 200 })).kind, "ok");
  assert.equal((await check({ "http://a.test/page": [301, "https://www.a.test/page/"], "https://www.a.test/page/": 200 }, "http://a.test/page")).kind, "ok");
});

test("a redirect that ends in 404 is dead", async () => {
  assert.equal((await check({ "https://a.test/page": [301, "/gone"], "https://a.test/gone": 404 })).kind, "dead");
});

test("collect reads the sitemap paths from the base and groups pages by link", async () => {
  const pages = {
    "http://localhost:3000/sitemap.xml": "<urlset><url><loc>https://flowstate.net.nz/</loc></url><url><loc>https://flowstate.net.nz/b/</loc></url></urlset>",
    "http://localhost:3000/": '<a href="https://a.test/">a</a>',
    "http://localhost:3000/b/": '<a href="https://a.test/">a</a>',
  };
  const { links } = await collect("http://localhost:3000", async (url) => new Response(pages[url]));
  assert.deepEqual([...links], [["https://a.test/", ["/", "/b/"]]]);
});

test("collect fails clearly when the sitemap can't be read", async () => {
  await assert.rejects(collect("https://x.test", async () => res(500)), /Couldn't read .*sitemap\.xml: HTTP 500/);
});

test("checkAll checks every link and report lists the dead one with its pages", async () => {
  const urls = ["https://a.test/1", "https://a.test/2", "https://b.test/"];
  const results = await checkAll(urls, { fetchFn: fake({ [urls[0]]: 200, [urls[1]]: 404, [urls[2]]: 403 }), sleep });
  const out = report({ base: "https://x.test", pages: 1, links: new Map(urls.map((u) => [u, ["/p/"]])), results });
  assert.match(out, /1 ok, 1 dead, 0 moved, 1 blocked or unclear/);
  assert.match(out, /\| https:\/\/a\.test\/2 \| HTTP 404 \| \/p\/ \|/);
});
