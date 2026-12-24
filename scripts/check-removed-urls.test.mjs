import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { apply, check, parseKnown, parseRedirects } from "./check-removed-urls.mjs";

function site(redirects, pages = ["", "new/"]) {
  const out = mkdtempSync(join(tmpdir(), "removed-"));
  for (const p of pages) {
    mkdirSync(join(out, p), { recursive: true });
    writeFileSync(join(out, p, "index.html"), "<html></html>");
  }
  writeFileSync(join(out, "sitemap.xml"), pages.map((p) => `<url><loc>https://flowstate.net.nz/${p}</loc></url>`).join(""));
  writeFileSync(join(out, "_redirects"), redirects);
  return out;
}

function problems(redirects, known, pages) {
  const out = site(redirects, pages);
  try { return check(out, known).problems; } finally { rmSync(out, { recursive: true, force: true }); }
}

test("redirect rules: comments, statuses, slashes, splats, placeholders, conditions", () => {
  const [a, b, c, d] = parseRedirects("# note\n\n/a  /new/ # why\n/b/* /new/:splat 302!\n/c/:id /new/ 301 Country=nz\n/d q=:q /new/\n").map((r) => r);
  assert.deepEqual([a.status, a.line, b.status, b.force, c.conditional, d.conditional], [301, 3, 302, true, true, true]);
  assert.equal(apply(a, "/a/"), "/new/");
  assert.equal(apply(a, "/a/b"), null);
  assert.equal(apply(b, "/b/x/y"), "/new/x/y");
  assert.equal(apply(b, "/b/"), "/new/");
  assert.equal(apply(b, "/bee"), null);
  assert.equal(apply(c, "/c/1"), null);
  assert.deepEqual(parseKnown("# c\n/a/\ngone /b/  # why\n"), [{ path: "/a/", gone: false }, { path: "/b/", gone: true }]);
});

test("a removed page fails until it is redirected or marked gone", () => {
  const known = "/\n/new/\n/old/\n";
  assert.match(problems("", known).join(), /\/old\/: was published/);
  assert.match(problems("/old/ /new/ 404", known).join(), /\/old\/: was published/);
  assert.deepEqual(problems("/old /new/ 301", known), []);
  assert.deepEqual(problems("", "/\n/new/\ngone /old/\n"), []);
});

test("a built page outside the sitemap is not a removal", () => {
  const out = site("", ["", "new/"]);
  mkdirSync(join(out, "hidden"));
  writeFileSync(join(out, "hidden", "index.html"), "");
  assert.deepEqual(check(out, "/\n/new/\n/hidden/\n").problems, []);
  rmSync(out, { recursive: true, force: true });
});

test("new pages must be listed, and a gone page must stay gone", () => {
  assert.match(problems("", "/\n").join(), /\/new\/: in the sitemap but not in/);
  assert.match(problems("", "/\ngone /new/\n").join(), /marked gone/);
});

test("redirect targets must exist and must not chain", () => {
  const known = "/\n/new/\n";
  assert.match(problems("/x /nowhere/", known).join(), /isn't built/);
  assert.match(problems("/x /y/\n/y/ /new/", known).join(), /chain/);
  assert.match(problems("/x /new/\n/new/ / 301!", known).join(), /chain/);
  assert.deepEqual(problems("/x https://example.com/a 301\n/y https://flowstate.net.nz/new/#top", known), []);
});
