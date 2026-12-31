// Fails a pull request into `main` that should have gone into `staging` (D47).
// Allowed: the release (from this repo's own `staging`), or a change to workflow files only.
// CI runs it with HEAD_REF, HEAD_REPO and REPO set, and the changed file paths on stdin.

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export function mainPrProblem({ headRef, headRepo, repo, files }) {
  if (headRef === "staging" && headRepo === repo) return "";
  const other = files.filter((f) => !f.startsWith(".github/workflows/"));
  if (files.length && !other.length) return "";
  return `Pull requests go into staging, not main (D47). ${files.length ? `This one changes ${other.slice(0, 5).join(", ")}${other.length > 5 ? ` and ${other.length - 5} more` : ""}.` : "No changed files were listed."}
Fix: change the base branch to staging (Edit, next to the title), then close and reopen the pull request so every check runs. For an urgent release, merge into staging, then run the Weekly release workflow by hand.`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { HEAD_REF: headRef, HEAD_REPO: headRepo, REPO: repo } = process.env;
  const problem = mainPrProblem({ headRef, headRepo, repo, files: readFileSync(0, "utf8").split(/\r?\n/).filter(Boolean) });
  console.log(problem || "This pull request may go into main.");
  process.exitCode = problem ? 1 : 0;
}
