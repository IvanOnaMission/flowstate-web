import assert from "node:assert/strict";
import test from "node:test";
import { mainPrProblem } from "./check-main-pr.mjs";

const pr = (over) => mainPrProblem({ headRef: "claude/x", headRepo: "o/r", repo: "o/r", files: [], ...over });

test("the release from staging may go into main", () => assert.equal(pr({ headRef: "staging", files: ["src/app/page.tsx"] }), ""));
test("a workflow-only change may go into main", () => assert.equal(pr({ files: [".github/workflows/tests.yml"] }), ""));
test("PR 303: posts sent straight into main fail", () => assert.match(pr({ files: ["src/content/posts/a.ts"] }), /go into staging[\s\S]*src\/content\/posts\/a\.ts/));
test("a workflow change with anything else fails", () => assert.match(pr({ files: [".github/workflows/tests.yml", "package.json"] }), /package\.json/));
test("a fork's branch called staging fails", () => assert.notEqual(pr({ headRef: "staging", headRepo: "x/r", files: ["a"] }), ""));
test("an empty file list fails", () => assert.notEqual(pr(), ""));
