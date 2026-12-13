import { test } from "node:test";
import assert from "node:assert/strict";
import { automate, barPos, commit, load, money, parse, setMode, setPayOut, slide, typeText as type, verdict } from "./calc.ts";

test("the example figures give the numbers Jordan signed off", () => {
  const s = load();
  assert.equal(s.payOut, false);
  assert.equal(s.out.p0, "$320K");
  assert.equal(s.out.cost, "-$195K");
  assert.equal(s.out.tnp, "$125K");
  assert.equal(verdict(s.out.m)[1], "Below normal for tradies");
  assert.equal(s.out.now, "$188K");
  assert.equal(s.out.after, "$542K");
  assert.equal(s.out.tnpA, "$223K");
  assert.equal(verdict(s.out.mA)[1], "Normal for tradies");
  assert.equal(s.out.autLabel, "25 of 50 h");
  assert.equal(s.out.multNow, "1.5 times true net profit, at 50 hours a week from you");
});

test("all 50 hours automated is worth $1.280M", () => {
  const s = automate(load(), 50);
  assert.equal(s.out.after, "$1.280M");
  assert.equal(s.out.raw.mAfter, 4);
});

test("automation cannot go past the hours worked", () => {
  let s = type(load(), "hrs", "30");
  assert.equal(s.autMax, 30);
  assert.equal(s.aut, 25);
  s = type(s, "hrs", "20");
  assert.equal(s.aut, 20);
  s = automate(s, 45);
  assert.equal(s.out.autLabel, "20 of 20 h");
});

test("badges at the thresholds", () => {
  assert.equal(verdict(0.12)[1], "Normal for tradies");
  assert.equal(verdict(240000 / 2000000)[1], "Normal for tradies");
  assert.equal(verdict(0.08)[1], "Normal for tradies");
  assert.equal(verdict(0.0799)[1], "Below normal for tradies");
  assert.equal(verdict(0.1201)[1], "Nice");
  assert.equal(verdict(0.15)[1], "Real Nice");
  assert.equal(verdict(0.18)[1], "Killing it");
  assert.equal(verdict(0.21)[1], "Ultimate");
  assert.equal(verdict(-0.05)[1], "Losing money");
  assert.equal(verdict(null)[1], "");
});

test("typed margins land on the right badge", () => {
  // $2M revenue, owner's 50 hours at $75 cost $195K. Profit of $435K leaves $240K true: 12.0%.
  let s = type(load(), "np", "435k");
  assert.equal(s.out.m, 0.12);
  assert.equal(verdict(s.out.m)[1], "Normal for tradies");
  s = type(load(), "np", "615k"); // 420K true, 21.0%
  assert.equal(verdict(s.out.m)[1], "Ultimate");
  s = type(load(), "np", "100k"); // -95K true
  assert.equal(verdict(s.out.m)[1], "Losing money");
  assert.equal(s.out.lossNow, true);
  assert.equal(s.out.now, "$0");
});

test("the parser and the K and M format", () => {
  assert.equal(parse("2M"), 2000000);
  assert.equal(parse("250k"), 250000);
  assert.equal(parse("2,000,000"), 2000000);
  assert.equal(parse("$1.25m"), 1250000);
  assert.ok(Number.isNaN(parse("abc")));
  assert.equal(money(950), "$950");
  assert.equal(money(14040), "$14K");
  assert.equal(money(23400), "$23.4K");
  assert.equal(money(1250000), "$1.250M");
  assert.equal(money(-56000), "-$56K");
});

test("net profit is capped at half of revenue", () => {
  let s = slide(load(), "rev", 0); // $100K revenue
  assert.equal(s.txt.rev, "100K");
  assert.equal(s.txt.np, "50K");
  s = type(s, "np", "90k");
  s = commit(s, "np");
  assert.equal(s.txt.np, "50K");
});

test("revenue slider is stretched: $1M a third of the way, $10M two thirds", () => {
  const s = type(load(), "rev", "1M");
  assert.equal(s.pos.rev, 333);
  assert.equal(type(load(), "rev", "10M").pos.rev, 667);
  assert.equal(slide(load(), "rev", 1000).txt.rev, "100.000M");
});

test("pay toggle adds the owner's pay back", () => {
  const s = setPayOut(load(), true);
  assert.equal(s.out.p0, "$440K");
});

test("salary switch carries the cost across in $10K steps", () => {
  const s = setMode(load(), "sal");
  assert.equal(s.txt.sal, "200K"); // 50 h x 52 x $75 = $195K, to the nearest $10K
  assert.equal(s.out.cost, "-$200K");
  assert.equal(setMode(s, "hour").txt.rate, "75");
});

test("bar: 0 to 25% spread evenly between 12% and 88% of the bar", () => {
  assert.equal(barPos(0), 12);
  assert.equal(barPos(0.25), 88);
  assert.ok(Math.abs(barPos(-1)) < 1e-9);
  assert.ok(Math.abs(barPos(0.6) - 100) < 1e-9);
});
