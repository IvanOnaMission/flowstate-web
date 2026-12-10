import { test } from "node:test";
import assert from "node:assert/strict";
import { fitLabel, isNurture, isQualified } from "./qualify.ts";
import {
  GROWTH_GROW,
  GROWTH_HAPPY,
  GROWTH_STRESSED,
  INVEST_DEPENDS,
  INVEST_NO,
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
} from "./questions.ts";

const good = {
  role: ROLE_OWNER,
  turnover: TURNOVER_MID,
  invest: INVEST_YES,
  priority: PRIORITY_NOW,
  growth: GROWTH_STRESSED,
};

test("too stressed is a good lead", () => {
  assert.equal(isQualified(good), true);
  assert.equal(isNurture(good), false);
});

test("a business partner qualifies the same way an owner does", () => {
  assert.equal(isQualified({ ...good, role: ROLE_PARTNER }), true);
});

test("manager, other, under $1M, or invest no is nurture", () => {
  assert.equal(isNurture({ ...good, role: ROLE_MANAGER }), true);
  assert.equal(isNurture({ ...good, role: ROLE_OTHER }), true);
  assert.equal(isNurture({ ...good, turnover: TURNOVER_UNDER }), true);
  assert.equal(isNurture({ ...good, invest: INVEST_NO }), true);
});

test("just looking and happy together is nurture; either one alone is not", () => {
  assert.equal(isNurture({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_HAPPY }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_STRESSED }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_LOOKING, growth: GROWTH_GROW }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_NOW, growth: GROWTH_HAPPY }), true);
  assert.equal(isQualified({ ...good, priority: PRIORITY_SOON, growth: GROWTH_HAPPY }), true);
});

test("depends on the cost can still book", () => {
  assert.equal(isQualified({ ...good, invest: INVEST_DEPENDS }), true);
});

test("fit label stays incomplete until every rule field is in", () => {
  assert.equal(fitLabel(good, false), "Incomplete");
  assert.equal(fitLabel(good, true), "Qualified for the audit");
  assert.equal(fitLabel({ ...good, invest: INVEST_NO }, true), "Playbook only");
});
