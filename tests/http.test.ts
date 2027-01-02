import assert from "node:assert/strict";
import { test } from "node:test";
import { readForm } from "../lib/http.ts";

let visitor = 0;
const post = (body: BodyInit, headers: Record<string, string> = {}) =>
  new Request("https://site.test/api/lead/", {
    method: "POST",
    body,
    headers: { host: "site.test", "content-type": "application/x-www-form-urlencoded", "x-forwarded-for": `test-${visitor++}`, ...headers },
    duplex: "half",
  } as RequestInit);

test("reads a form, with letters from any language", async () => {
  const data = await readForm(post(new URLSearchParams({ name: "Zoë عمر" }).toString()));
  assert.ok(data instanceof URLSearchParams);
  assert.equal(data.get("name"), "Zoë عمر");
});

test("refuses other websites and other kinds of content", async () => {
  assert.equal(await readForm(post("a=1", { origin: "https://evil.test" })), 403);
  assert.equal(await readForm(post("a=1", { origin: "null" })), 403);
  assert.equal(await readForm(post("{}", { "content-type": "application/json" })), 415);
});

test("stops reading an upload without a stated size once it is too long", async () => {
  let sent = 0;
  const endless = new ReadableStream({
    pull(controller) {
      sent += 10_000;
      controller.enqueue(new Uint8Array(10_000).fill(97));
    },
  });
  assert.equal(await readForm(post(endless)), 413);
  assert.ok(sent < 100_000, `read ${sent} bytes`);
});

test("one visitor gets 8 sends in ten minutes", async () => {
  const same = { "x-forwarded-for": "203.0.113.9" };
  for (let i = 0; i < 8; i++) assert.ok((await readForm(post("a=1", same))) instanceof URLSearchParams);
  assert.equal(await readForm(post("a=1", same)), 429);
});
