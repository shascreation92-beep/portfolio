import assert from "node:assert/strict";
import { test } from "node:test";
import { leadMath } from "../lib/lead-math.ts";

const example = { adSpend: 1500, fee: 500, leads: 40, closeRate: 20, profit: 400 };

test("works out the example on the page", () => {
  assert.deepEqual(leadMath(example), { totalCost: 2000, customers: 8, costPerLead: 50, costPerCustomer: 250, breakEvenPerLead: 80, left: 1200, returned: 1.6 });
});

test("shows a loss as a negative number", () => {
  assert.equal(leadMath({ ...example, leads: 10 })?.left, -1200);
});

test("does not divide by zero", () => {
  const result = leadMath({ adSpend: 0, fee: 0, leads: 0, closeRate: 0, profit: 0 });
  assert.equal(result?.costPerLead, null);
  assert.equal(result?.costPerCustomer, null);
  assert.equal(result?.returned, null);
});

test("refuses missing, negative and impossible numbers", () => {
  assert.equal(leadMath({ ...example, leads: NaN }), undefined);
  assert.equal(leadMath({ ...example, fee: -1 }), undefined);
  assert.equal(leadMath({ ...example, closeRate: 101 }), undefined);
});
