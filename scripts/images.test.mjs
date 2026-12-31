// Run: node --test --experimental-strip-types scripts/images.test.mjs
import assert from "node:assert/strict";
import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { test } from "node:test";

const list = JSON.parse(readFileSync("src/lib/image-sizes.json", "utf8"));
const copy = (src, w) => `public${src.replace("/assets/", "/assets/sized/").replace(/\.\w+$/, `-${w}.webp`)}`;

test("every listed photo and every smaller copy exists", () => {
  for (const [src, widths] of Object.entries(list)) {
    assert.ok(existsSync(`public${src}`), src);
    for (const w of widths) assert.ok(existsSync(copy(src, w)), copy(src, w));
  }
});

test("every photo a post uses has smaller copies (if not: node scripts/build-images.mjs)", () => {
  for (const f of globSync("public/assets/{team,blog/*}/*.jpg")) {
    const src = f.replaceAll("\\", "/").replace("public", "");
    assert.ok(list[src], src);
  }
});

test("no copy is heavier than the original", () => {
  for (const [src, widths] of Object.entries(list))
    for (const w of widths) assert.ok(statSync(copy(src, w)).size <= statSync(`public${src}`).size, copy(src, w));
});
