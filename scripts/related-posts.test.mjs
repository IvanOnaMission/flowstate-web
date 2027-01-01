// Every post names three related posts, and every post is named by at least three others.
// Without this, older posts lose their links as new ones are published.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { relatedBySubject, relatedSlugs } from "../src/lib/related-posts.ts";

const dir = new URL("../src/content/posts/", import.meta.url);
const slugs = readdirSync(dir)
  .filter((f) => f.endsWith(".ts"))
  .map((f) => readFileSync(new URL(f, dir), "utf8").match(/^ {2}slug: "([^"]+)"/m)[1]);

test("every post has an entry, and every entry is a post", () => {
  assert.deepEqual(Object.keys(relatedBySubject).sort(), [...slugs].sort(), "add the new post to src/lib/related-posts.ts");
});

test("each entry names three different posts that exist, never itself", () => {
  for (const [slug, related] of Object.entries(relatedBySubject)) {
    assert.equal(new Set(related).size, 3, slug);
    for (const r of related) {
      assert.ok(slugs.includes(r), `${slug} points to ${r}, which isn't a post`);
      assert.notEqual(r, slug);
    }
  }
});

test("at least three other posts point to every post", () => {
  const all = Object.values(relatedBySubject).flat();
  for (const s of slugs) {
    const n = all.filter((r) => r === s).length;
    assert.ok(n >= 3, `${s} is named by ${n} posts; name it in more entries of src/lib/related-posts.ts`);
  }
});

test("the fourth link is the newest post not already shown", () => {
  const order = ["new", "a", "ai-receptionist-when-it-gets-it-wrong", "ai-running-a-trade-business-office", "when-automations-break-silently", "ai-receptionist-for-tradies"];
  assert.deepEqual(relatedSlugs("ai-receptionist-for-tradies", order), [...relatedBySubject["ai-receptionist-for-tradies"], "new"]);
  assert.deepEqual(relatedSlugs("new", order), order.slice(1, 5));
});
