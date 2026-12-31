import test from "node:test";
import assert from "node:assert/strict";
import { groupFindings, sitemapPaths } from "./check-a11y.mjs";

test("sitemapPaths reads the path of every page", () => {
  const xml = "<urlset><url><loc>https://flowstate.net.nz/</loc></url><url><loc>https://flowstate.net.nz/ai-consultant-for-trades-nz/</loc></url></urlset>";
  assert.deepEqual(sitemapPaths(xml), ["/", "/ai-consultant-for-trades-nz/"]);
});

const label = { id: "label", impact: "critical", help: "Form elements must have labels", nodes: [{ html: "<input>", why: "no label" }] };
const contrast = { id: "color-contrast", impact: "serious", help: "Contrast", nodes: [{ html: "<p>", why: "3.8" }] };

test("the same problem on several pages is listed once, most widespread first", () => {
  const groups = groupFindings([
    { path: "/a/", size: "phone", violations: [contrast, label] },
    { path: "/b/", size: "phone", violations: [label] },
  ]);
  assert.deepEqual(groups.map((g) => [g.rule, [...g.seen]]), [
    ["label", ["/a/ (phone)", "/b/ (phone)"]],
    ["color-contrast", ["/a/ (phone)"]],
  ]);
});

test("pages with no problems give an empty list", () => {
  assert.deepEqual(groupFindings([{ path: "/", size: "phone", violations: [] }]), []);
});
