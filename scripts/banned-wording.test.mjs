import assert from "node:assert/strict";
import test from "node:test";
import { BANNED, bannedWording } from "./banned-wording.mjs";

const rules = BANNED.map((r) => ({ ...r, waiting: [] }));
const found = (text) => bannedWording(new Map([["/a/", text]]), rules).join("\n");

// Each line is wording that went live, or that a decision names.
for (const [decision, text] of [
  ["D41", "Flow State sets it up in the owner's name, and trains the team."],
  ["D41", "builds that, and trains the people who have to use it"],
  ["D41", "then trains people on their own job"],
  ["D41", "the same systems. Flow State trains them in."],
  ["D41", "It trains each person on the part they actually do"],
  ["D41", "the other admin, and team training around Fergus"],
  ["D41", "Training is short, because there is one person to show."],
  ["D39", "the automation service: we host it for them"],
  ["D40", "Hosted in Singapore by default"],
  ["D50", "with 30 days of support"],
  ["D51", "Your data is never used for training."],
  ["D71", "automating its own business for six years"],
]) test(`${decision} catches: ${text}`, () => assert.match(found(text), new RegExp(decision)));

// Allowed today, so it must keep passing.
for (const text of [
  "wire it into quoting, then train the team to use it properly",
  "Training your staff to run and use them isn't part of Flow State's standard offer",
  "don't train on your data by default",
  "for five years",
]) test(`allows: ${text}`, () => assert.equal(found(text), ""));

test("a waiting page may keep the wording, and its entry fails once the wording is gone", () => {
  const rule = [{ decision: "D41", pattern: /trains/, instead: "x", waiting: ["/a/"] }];
  assert.deepEqual(bannedWording(new Map([["/a/", "trains"]]), rule), []);
  assert.deepEqual(bannedWording(new Map([["/a/", "trains"]]), [{ ...rule[0], waiting: [], allowed: ["/a/"] }]), []);
  assert.match(bannedWording(new Map([["/a/", "fixed"]]), rule)[0], /remove it from "waiting"/);
});
