import assert from "node:assert/strict";
import { test } from "node:test";
import { forms, isEmail, normaliseUrl, startedField, trapField, type FormId } from "../lib/forms.ts";
import { tooManySends } from "../lib/rate-limit.ts";
import { checkSubmission } from "../lib/submission.ts";

const now = 1_800_000_000_000;

const good: Record<string, string> = {
  name: "Test Person",
  email: "test@example.com",
  url: "example.com",
  message: "Please look at our store.",
  questions: "best walnut dining table",
  fileUrl: "https://example.com/products.csv",
  productCount: "200",
  plan: "audit",
  callTime: "Tuesday 10am Eastern",
  consent: "yes",
  [startedField]: String(now - 30_000),
};

const post = (changes: Record<string, string> = {}) => new URLSearchParams({ ...good, ...changes });

for (const form of Object.keys(forms) as FormId[]) {
  test(`${form}: accepts a complete form and keeps only its own fields`, () => {
    const result = checkSubmission(form, post(), now);
    assert.equal(result.ok, true);
    if (!result.ok) return;
    const allowed: string[] = forms[form].map((field) => field.name);
    assert.deepEqual(Object.keys(result.values).filter((key) => !allowed.includes(key)), []);
  });

  test(`${form}: names every missing required field`, () => {
    const result = checkSubmission(form, new URLSearchParams({ consent: "yes" }), now);
    const required = forms[form].filter((field) => field.required).map((field) => field.name);
    assert.deepEqual(result, {
      ok: false,
      reason: "fields",
      fields: Object.fromEntries(required.map((name) => [name, "required"])),
    });
  });
}

test("refuses a form without consent", () => {
  assert.deepEqual(checkSubmission("contact", post({ consent: "" }), now), { ok: false, reason: "consent" });
});

test("reports a bad email, a bad address, a long text and an unknown plan", () => {
  const result = checkSubmission("plan", post({ email: "test@", url: "javascript:alert(1)", message: "a".repeat(3001), plan: "gold" }), now);
  assert.deepEqual(result, {
    ok: false,
    reason: "fields",
    fields: { email: "email", plan: "choice", url: "url", message: "too-long" },
  });
});

test("blocks a filled trap field, a form sent too fast and a message full of links", () => {
  const spam = { ok: false, reason: "spam" };
  assert.deepEqual(checkSubmission("contact", post({ [trapField]: "123" }), now), spam);
  assert.deepEqual(checkSubmission("contact", post({ [startedField]: String(now - 500) }), now), spam);
  assert.deepEqual(checkSubmission("contact", post({ message: "https://a.example ".repeat(6) }), now), spam);
});

test("accepts a form sent without JavaScript, which has no start time", () => {
  assert.equal(checkSubmission("contact", post({ [startedField]: "" }), now).ok, true);
});

test("removes line breaks from single-line fields, so they cannot add mail headers", () => {
  const result = checkSubmission("contact", post({ name: "Test\r\nBcc: other@example.com" }), now);
  assert.equal(result.ok && result.values.name, "Test Bcc: other@example.com");
});

test("checks email addresses", () => {
  assert.equal(isEmail("a.b+c@shop.co.uk"), true);
  for (const bad of ["a@b", "a b@c.com", "a@b.com,c@d.com", "<a@b.com>", ""]) assert.equal(isEmail(bad), false, bad);
});

test("completes and checks web addresses", () => {
  assert.equal(normaliseUrl("example.com"), "https://example.com/");
  assert.equal(normaliseUrl("http://example.co.uk/shop"), "http://example.co.uk/shop");
  for (const bad of ["example", "ftp://example.com", "https://user:pass@example.com", "http://"]) assert.equal(normaliseUrl(bad), null, bad);
});

test("allows eight sends in ten minutes, then allows more once the time has passed", () => {
  for (let send = 0; send < 8; send += 1) assert.equal(tooManySends("a", now), false);
  assert.equal(tooManySends("a", now), true);
  assert.equal(tooManySends("b", now), false);
  assert.equal(tooManySends("a", now + 10 * 60 * 1000), false);
});

test("all senders together have a limit, for each kind of form", () => {
  const start = now + 10_000_000;
  for (let sender = 0; sender < 150; sender++) assert.equal(tooManySends(`together 10.2.0.${sender}`, start), false);
  assert.equal(tooManySends("together 10.3.0.1", start), true);
  assert.equal(tooManySends("other 10.3.0.1", start), false);
});
