// Checks the docs index in AGENTS.md against the repo, and the decision log for reused numbers.
// Runs inside `npm test` (check-docs.test.mjs), so every pull request gets it.
// Usage (repo root): node scripts/check-docs.mjs

import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

/** Repo paths in the first column of the index table. External rows have none that start this way. */
export function indexPaths(agentsMd) {
  return agentsMd.split(/\r?\n/).filter((l) => l.startsWith("|"))
    .flatMap((l) => [...l.split("|")[1].matchAll(/`([^`]+)`/g)].map((m) => m[1]))
    .filter((p) => p === "AGENTS.md" || /^(docs|\.claude|scripts)\//.test(p));
}

const matcher = (p) => p.endsWith("/")
  ? (file) => file.startsWith(p)
  : (file) => new RegExp(`^${p.split("*").map((s) => s.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join("[^/]*")}$`).test(file);

/** Problems, given the index text, the decision log text and every file path to consider. */
export function docsProblems(agentsMd, decisionsMd, files) {
  const problems = [];
  const paths = indexPaths(agentsMd);
  for (const p of paths) if (!files.some(matcher(p))) problems.push(`AGENTS.md: the index lists ${p}, which doesn't exist`);
  for (const f of files) if (f.startsWith("docs/") && !paths.some((p) => matcher(p)(f)))
    problems.push(`${f}: not covered by a row in the AGENTS.md index`);
  const seen = new Set();
  for (const [, id] of decisionsMd.matchAll(/^\| (D\d+) \|/gm)) {
    if (seen.has(id)) problems.push(`docs/decisions.md: ${id} is used twice; give the newer row the next free number`);
    seen.add(id);
  }
  return problems;
}

export function repoProblems(root) {
  const walk = (dir) => existsSync(join(root, dir))
    ? readdirSync(join(root, dir), { withFileTypes: true }).flatMap((d) => d.isDirectory() ? walk(`${dir}/${d.name}`) : [`${dir}/${d.name}`]) : [];
  const read = (f) => readFileSync(join(root, f), "utf8");
  return docsProblems(read("AGENTS.md"), read("docs/decisions.md"), ["AGENTS.md", ...walk("docs"), ...walk(".claude"), ...walk("scripts")]);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const problems = repoProblems(process.cwd());
  console.log(problems.length ? problems.map((p) => `- ${p}`).join("\n") : "The docs index and the decision numbers are fine.");
  process.exitCode = problems.length ? 1 : 0;
}
