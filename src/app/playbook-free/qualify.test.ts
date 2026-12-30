import { test } from "node:test";
import assert from "node:assert/strict";
import { fitLabel, hidesVsl, isMetaQualified, isNurture, isQualified, officeStaffAtLeast3 } from "./qualify.ts";
import {
  GROWTH_GROW,
  GROWTH_HAPPY,
  GROWTH_STRESSED,
  INVEST_10K_20K,
  INVEST_10K_20K_EN,
  INVEST_20K_PLUS,
  INVEST_2K_5K,
  INVEST_5K_10K,
  INVEST_5K_10K_EN,
  INVEST_DEPENDS,
  INVEST_NO,
  INVEST_NOT_READY,
  INVEST_NOT_READY_5K,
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
  questions,
} from "./questions.ts";

const good = {
  role: ROLE_OWNER,
  turnover: TURNOVER_MID,
  invest: INVEST_5K_10K,
  priority: PRIORITY_NOW,
  growth: GROWTH_STRESSED,
};

test("question 8 asks for an NZD investment range with a $5,000 floor", () => {
  const invest = questions.find((q) => q.field === "invest");
  assert.ok(invest);
  assert.equal(
    invest.question,
    "If we can show AI will save you real time and money, roughly what could you invest in setting it up?",
  );
  assert.deepEqual(
    invest.options.map((o) => o.label),
    [INVEST_NOT_READY, INVEST_5K_10K, INVEST_10K_20K, INVEST_20K_PLUS],
  );
  for (const label of invest.options.map((o) => o.label)) {
    assert.equal(label.includes("–") || label.includes("—"), false, label);
  }
});

test("too stressed is a good lead", () => {
  assert.equal(isQualified(good), true);
  assert.equal(isNurture(good), false);
});

test("a business partner qualifies the same way an owner does", () => {
  assert.equal(isQualified({ ...good, role: ROLE_PARTNER }), true);
});

test("manager, other, under $1M, or not ready to invest is nurture", () => {
  assert.equal(isNurture({ ...good, role: ROLE_MANAGER }), true);
  assert.equal(isNurture({ ...good, role: ROLE_OTHER }), true);
  assert.equal(isNurture({ ...good, turnover: TURNOVER_UNDER }), true);
  assert.equal(isNurture({ ...good, invest: INVEST_NOT_READY }), true);
});

test("just looking and happy together is nurture; either one alone is not", () => {
  assert.equal(isNurture({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_HAPPY }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_STRESSED }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_GROW }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_NOW, growth: GROWTH_HAPPY }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_SOON, growth: GROWTH_HAPPY }), true);
});

test("not ready to invest disqualifies; $5,000 - $10,000 through $20,000+ qualify", () => {
  assert.equal(isNurture({ ...good, invest: INVEST_NOT_READY }), true);
  assert.equal(isQualified({ ...good, invest: INVEST_NOT_READY }), false);
  for (const invest of [INVEST_5K_10K, INVEST_10K_20K, INVEST_20K_PLUS]) {
    assert.equal(isQualified({ ...good, invest }), true, invest);
    assert.equal(isNurture({ ...good, invest }), false, invest);
  }
});

test("not ready to invest hides the VSL; qualifying brackets and other nurture answers still show it", () => {
  assert.equal(hidesVsl(INVEST_NOT_READY), true);
  assert.equal(hidesVsl(INVEST_5K_10K), false);
  assert.equal(hidesVsl(INVEST_10K_20K), false);
  assert.equal(hidesVsl(INVEST_20K_PLUS), false);
  assert.equal(hidesVsl(INVEST_NO), false);
  assert.equal(hidesVsl(undefined), false);
});

test("the previous first option still disqualifies and hides the VSL", () => {
  assert.equal(isNurture({ ...good, invest: INVEST_NOT_READY_5K }), true);
  assert.equal(isQualified({ ...good, invest: INVEST_NOT_READY_5K }), false);
  assert.equal(hidesVsl(INVEST_NOT_READY_5K), true);
  assert.equal(fitLabel({ ...good, invest: INVEST_NOT_READY_5K }, true), "Playbook only");
});

test("old Yes / Depends / No answers keep the previous booking rule", () => {
  assert.equal(isQualified({ ...good, invest: INVEST_YES }), true);
  assert.equal(isQualified({ ...good, invest: INVEST_DEPENDS }), true);
  assert.equal(isNurture({ ...good, invest: INVEST_NO }), true);
});

test("earlier unreleased under-$5,000 labels stay nurture and hide the VSL", () => {
  assert.equal(isNurture({ ...good, invest: INVEST_UNDER_2K }), true);
  assert.equal(isNurture({ ...good, invest: INVEST_2K_5K }), true);
  assert.equal(hidesVsl(INVEST_UNDER_2K), true);
  assert.equal(hidesVsl(INVEST_2K_5K), true);
  assert.equal(isQualified({ ...good, invest: INVEST_5K_10K_EN }), true);
  assert.equal(isQualified({ ...good, invest: INVEST_10K_20K_EN }), true);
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
  assert.equal(fitLabel({ ...good, invest: INVEST_NOT_READY }, true), "Playbook only");
  assert.equal(fitLabel({ ...good, invest: INVEST_5K_10K }, true), "Qualified for the audit");
});
