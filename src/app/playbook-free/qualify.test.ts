import { test } from "node:test";
import assert from "node:assert/strict";
import { fitLabel, isMetaQualified, isNurture, isQualified, officeStaffAtLeast3 } from "./qualify.ts";
import {
  GROWTH_GROW,
  GROWTH_HAPPY,
  GROWTH_STRESSED,
  INVEST_10K_20K,
  INVEST_20K_PLUS,
  INVEST_2K_5K,
  INVEST_5K_10K,
  INVEST_DEPENDS,
  INVEST_NO,
  INVEST_UNDER_2K,
  INVEST_YES,
  PRIORITY_LOOKING,
  PRIORITY_NOW,
  PRIORITY_SOON,
  ROLE_MANAGER,
  ROLE_OTHER,
  ROLE_OWNER,
  ROLE_PARTNER,
  TURNOVER_MID,
  TURNOVER_UNDER,
  needsPriceTalk,
  questions,
} from "./questions.ts";

const good = {
  role: ROLE_OWNER,
  turnover: TURNOVER_MID,
  invest: INVEST_5K_10K,
  priority: PRIORITY_NOW,
  growth: GROWTH_STRESSED,
};

test("question 8 asks for an NZD investment range", () => {
  const invest = questions.find((q) => q.field === "invest");
  assert.ok(invest);
  assert.equal(
    invest.question,
    "If we can show AI will save you real time and money, roughly what could you invest in setting it up?",
  );
  assert.deepEqual(
    invest.options.map((o) => o.label),
    [INVEST_UNDER_2K, INVEST_2K_5K, INVEST_5K_10K, INVEST_10K_20K, INVEST_20K_PLUS],
  );
});

test("too stressed is a good lead", () => {
  assert.equal(isQualified(good), true);
  assert.equal(isNurture(good), false);
});

test("a business partner qualifies the same way an owner does", () => {
  assert.equal(isQualified({ ...good, role: ROLE_PARTNER }), true);
});

test("manager, other, under $1M, or invest under $2,000 is nurture", () => {
  assert.equal(isNurture({ ...good, role: ROLE_MANAGER }), true);
  assert.equal(isNurture({ ...good, role: ROLE_OTHER }), true);
  assert.equal(isNurture({ ...good, turnover: TURNOVER_UNDER }), true);
  assert.equal(isNurture({ ...good, invest: INVEST_UNDER_2K }), true);
});

test("just looking and happy together is nurture; either one alone is not", () => {
  assert.equal(isNurture({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_HAPPY }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_STRESSED }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_GROW }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_NOW, growth: GROWTH_HAPPY }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_SOON, growth: GROWTH_HAPPY }), true);
});

test("Less than $2,000 disqualifies; $2,000 – $5,000 through $20,000+ qualify", () => {
  assert.equal(isNurture({ ...good, invest: INVEST_UNDER_2K }), true);
  assert.equal(isQualified({ ...good, invest: INVEST_UNDER_2K }), false);
  for (const invest of [INVEST_2K_5K, INVEST_5K_10K, INVEST_10K_20K, INVEST_20K_PLUS]) {
    assert.equal(isQualified({ ...good, invest }), true, invest);
    assert.equal(isNurture({ ...good, invest }), false, invest);
  }
});

test("only the $2,000 – $5,000 bracket needs a price-expectations flag", () => {
  assert.equal(needsPriceTalk(INVEST_2K_5K), true);
  assert.equal(needsPriceTalk(INVEST_UNDER_2K), false);
  assert.equal(needsPriceTalk(INVEST_5K_10K), false);
  assert.equal(needsPriceTalk(INVEST_10K_20K), false);
  assert.equal(needsPriceTalk(INVEST_20K_PLUS), false);
});

test("old Yes / Depends / No answers keep the previous booking rule", () => {
  assert.equal(isQualified({ ...good, invest: INVEST_YES }), true);
  assert.equal(isQualified({ ...good, invest: INVEST_DEPENDS }), true);
  assert.equal(isNurture({ ...good, invest: INVEST_NO }), true);
});

test("QualifiedLead is an owner with 3 or more admin staff, and does not change the booking rule", () => {
  assert.equal(officeStaffAtLeast3("3"), true);
  assert.equal(officeStaffAtLeast3("20"), true);
  assert.equal(officeStaffAtLeast3("20+"), true);
  assert.equal(officeStaffAtLeast3("2"), false);
  assert.equal(officeStaffAtLeast3("1"), false);
  assert.equal(officeStaffAtLeast3("None, it's just me"), false);
  assert.equal(officeStaffAtLeast3("3-5"), false);
  assert.equal(isMetaQualified({ role: ROLE_OWNER, admin_staff: "3" }), true);
  assert.equal(isMetaQualified({ role: ROLE_OWNER, admin_staff: "20+" }), true);
  assert.equal(isMetaQualified({ role: ROLE_OWNER, admin_staff: "2" }), false);
  assert.equal(isMetaQualified({ role: ROLE_PARTNER, admin_staff: "6" }), false);
  assert.equal(isMetaQualified({ role: ROLE_MANAGER, admin_staff: "10" }), false);
  assert.equal(isQualified({ ...good, role: ROLE_PARTNER }), true);
});

test("fit label stays incomplete until every rule field is in", () => {
  assert.equal(fitLabel(good, false), "Incomplete");
  assert.equal(fitLabel(good, true), "Qualified for the audit");
  assert.equal(fitLabel({ ...good, invest: INVEST_UNDER_2K }, true), "Playbook only");
  assert.equal(fitLabel({ ...good, invest: INVEST_2K_5K }, true), "Qualified for the audit");
});
