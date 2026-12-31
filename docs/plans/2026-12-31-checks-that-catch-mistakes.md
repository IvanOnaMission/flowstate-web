---
title: Turn repeat mistakes into checks
purpose: Design and build steps for the checks that replace remembering a rule, and for which pull requests merge without Johan reading them
read_when: changing a check in scripts/ or .github/workflows/, adding a banned phrase, or asking why a check failed
updated: 2026-12-31
audience: [Johan, agents]
status: in progress
stability: changing
owner: Johan
supersedes: none
---

## Why
When an agent makes a mistake that a rule already covers, a longer rule doesn't stop the next one. A check does. The aim is that Johan can run more work at once without reading every pull request.

Johan chose on 2026-12-31: pull requests into `staging` that pass every check merge without him reading them, except those that change words on the site.

## Approaches
1. **Checks in the scripts and CI the repo already has (picked).** They bind Ivan's Cursor agents and Claude alike, because they run on GitHub.
2. Claude Code hooks: faster feedback, but Cursor and other people never run them.
3. More rules in `AGENTS.md`: what we had. It is how "trains the team" went live against D41.

## Parts
| part | file | catches |
|---|---|---|
| Banned wording | `scripts/banned-wording.mjs`, read by `npm run audit:site` | wording a settled decision took off the site; a page still waiting on an answer is listed by name, and the listing itself fails once the wording is gone |
| Dashes on every sitemap page | `scripts/audit-site.mjs` | D34 beyond blog posts |
| Docs index | `scripts/check-docs.mjs`, run by `npm test` | an index path that doesn't exist, a doc missing from the index, a decision number used twice |
| Needs reading | `scripts/needs-reading.mjs` | tells the pull requests Johan reads from the rest: compares the words and pictures of the built site before and after, and the files that hold the rules and checks |
| Main guard | `scripts/check-main-pr.mjs`, `.github/workflows/main-guard.yml` | a pull request into `main` that isn't the weekly release or a workflow-only change (D47) |
| Lint and accessibility on pull requests | `.github/workflows/tests.yml` | warnings can't grow past today's 24; axe problems on any sitemap page |

## Order
1. This branch into `staging`: the scripts, tests and docs. Banned wording, dashes and the docs index work from then on, because CI already runs `audit:site` and `npm test`.
2. After the 4 January release has taken the scripts to `main`: the workflow pull request, straight into `main` with "[skip netlify]" (D47), then `main` merged back into `staging`. Until then, nothing merges without Johan.
3. Ivan (admin): require the checks "npm test", "SEO checks", "Lint", "Accessibility" and "Main guard" on `main`, and on `staging` if wanted. Not "Needs reading": it fails on purpose when Johan has to read, and he must still be able to merge. The weekly release passes because the checks also run on each push to `staging`, which is the commit it releases. Leave "Require branches to be up to date" off, or releases stop. Requiring checks on `staging` will probably refuse the release's last step, which moves `staging` level with `main`; that step only warns, and the next release still works.

## Limits
Checks don't judge whether a fact is true or a sentence is good. "Needs reading" doesn't see link targets, layout, plain numbers in script code, or text a page hands to a script without showing it at first. Banned wording matches exact patterns, so a banned idea in new words gets through; add the new words to the list when that happens.
