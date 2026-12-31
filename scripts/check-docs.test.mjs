import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { docsProblems, repoProblems } from "./check-docs.mjs";

const index = "| path | purpose |\n|---|---|\n| `docs/a.md` | see `docs/other.md` |\n| `docs/x/` | |\n| `docs/posts-*.md` | |\n| Plan ([link](https://x)) | |";
const files = ["docs/a.md", "docs/x/deep/b.md", "docs/posts-01.md"];
const log = "| D1 | a |\n| D2 | replaces D1 |";

test("a full index passes: exact paths, folders and patterns", () => assert.deepEqual(docsProblems(index, log, files), []));
test("a listed path that is gone", () => assert.match(docsProblems(index, log, files.slice(1)).join(), /lists docs\/a\.md, which doesn't exist/));
test("a doc nobody indexed", () => assert.match(docsProblems(index, log, [...files, "docs/new.md"]).join(), /docs\/new\.md: not covered/));
test("a decision number used twice", () => assert.match(docsProblems(index, `${log}\n| D2 | b |`, files).join(), /D2 is used twice/));

test("this repo's docs index and decision numbers", () =>
  assert.deepEqual(repoProblems(fileURLToPath(new URL("..", import.meta.url))), []));
