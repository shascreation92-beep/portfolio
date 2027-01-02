import assert from "node:assert/strict";
import { test } from "node:test";
import { parseResult } from "../lib/result.ts";

const filled = ["client: Oak Street Clinic", "problem: No page for implants", "work: Three treatment pages", "before: 12 calls a month", "after: 31 calls a month", "period: March to August 2027", "permission: yes"];
const change = (name: string, value: string) => filled.map((line) => (line.startsWith(`${name}:`) ? `${name}: ${value}` : line));

test("an empty result is not a result", () => {
  assert.equal(parseResult(filled.map((line) => `${line.split(":")[0]}:`), ""), undefined);
  assert.equal(parseResult([], ""), undefined);
});

test("a full result with permission is shown", () => {
  assert.equal(parseResult(filled, "We help clinics.")?.after, "31 calls a month");
});

test("half a result, a placeholder or no permission stops the build", () => {
  assert.throws(() => parseResult(change("after", ""), ""), /still needs: after/);
  assert.throws(() => parseResult(change("after", "[number] calls"), ""), /placeholder/);
  assert.throws(() => parseResult(change("client", "Demo Dental"), ""), /placeholder/);
  assert.throws(() => parseResult(change("before", "00 calls"), ""), /placeholder/);
  assert.throws(() => parseResult(change("permission", ""), ""), /permission/);
  assert.throws(() => parseResult(["clinet: X"], ""), /Unknown line/);
});

test("a page with a result may not say that there is none", () => {
  assert.throws(() => parseResult(filled, "Good work. We have no dental case study to show yet."), /no dental case study/);
});
