// Wording a settled decision took off the site. `npm run audit:site` fails on it in the visible
// text, title or description of any sitemap page, and in llms.txt.
//
// When wrong wording gets through: add the words here with the decision that rules them out, and a
// test line in banned-wording.test.mjs. Only settled decisions (docs/decisions.md) go in.
// `allowed` lists pages where the words are fine for good, such as a post about another company.
// `waiting` lists pages allowed to keep it until someone answers. Once a page no longer has the
// wording its entry fails, so the list can only shrink.

export const BANNED = [
  {
    decision: "D41",
    pattern: /\btrains (?:the|your|their) (?:team|staff|people|crew)\b|\btrains (?:people|staff)\b/i,
    instead: "training isn't part of the standard offer; leave it out",
    // Question 1 for Ivan in docs/status.md.
    waiting: [
      "/ai-by-business-size/",
      "/ai-for-five-plus-admin/",
      "/ai-for-ten-plus-admin/",
      "/blog/fergus-ai-whats-still-manual/",
      "/blog/simpro-ai-what-to-switch-on/",
      "/simpro-automation/",
    ],
  },
  { decision: "D39", pattern: /\b(?:we|Flow State) hosts? (?:it|them|this|your|the)\b/i, instead: "it runs on the client's own accounts" },
  { decision: "D40", pattern: /\bSingapore\b/i, instead: "name no default hosting region" },
  { decision: "D50", pattern: /\b(?:30|thirty) days(?:'|’)? (?:of )?support\b/i, instead: "not a standard part of the offer yet" },
  { decision: "D51", pattern: /\bnever used (?:for|to) train/i, instead: 'say the business plans Flow State sets up don\'t train on it "by default"' },
  { decision: "D71", pattern: /\bsix years\b/i, instead: "five years" },
];

/** Problems for a map of path to text. `rules` is a parameter for the tests. */
export function bannedWording(texts, rules = BANNED) {
  const problems = [];
  for (const { decision, pattern, instead, waiting = [], allowed = [] } of rules) {
    for (const [path, text] of texts) {
      const hit = text.match(pattern)?.[0];
      if (hit && !waiting.includes(path) && !allowed.includes(path)) problems.push(`${path}: "${hit}" was taken off the site by ${decision}: ${instead}`);
    }
    for (const path of waiting)
      if (!pattern.test(texts.get(path) ?? "")) problems.push(`${path}: no longer has the ${decision} wording; remove it from "waiting" in scripts/banned-wording.mjs`);
  }
  return problems;
}
