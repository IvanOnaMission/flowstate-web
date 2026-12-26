import assert from "node:assert/strict";
import test from "node:test";
import { monthlyEffort } from "../src/components/flow-estimate.ts";
test("measures current effort with no assumed recovery", () => {
  assert.deepEqual(monthlyEffort("12", "15"), { hours: 3, minutes: 0 });
  assert.deepEqual(monthlyEffort("7", "11"), { hours: 1, minutes: 17 });
  assert.deepEqual(monthlyEffort("0", "11"), { hours: 0, minutes: 0 });
});
test("requires whole numbers within the input limits", () => {
  for (const bad of ["", " ", "1.2", "-5", "0x10", "1e2", "1000000"]) {
    assert.equal(monthlyEffort(bad, "10"), null);
    assert.equal(monthlyEffort("10", bad), null);
  }
});
