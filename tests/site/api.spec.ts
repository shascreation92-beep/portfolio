import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type APIRequestContext } from "@playwright/test";
import { forms, type FieldRule, type FormId } from "../../lib/forms.ts";

let visitor = 0;
const headers = () => ({ accept: "application/json", "x-forwarded-for": `api-${process.pid}-${visitor++}` });
const send = (request: APIRequestContext, form: Record<string, string>, address = "/api/lead/", extra = {}) =>
  request.post(address, { form, headers: { ...headers(), ...extra } });
const received = async (request: APIRequestContext) => (await (await request.get(process.env.TEST_SERVICES!)).json()) as { mails: string[]; crm: Record<string, string>[] };
const saved = () =>
  readdirSync(process.env.TEST_LEADS_DIR!)
    .filter((name) => name.startsWith("leads-"))
    .flatMap((name) => readFileSync(path.join(process.env.TEST_LEADS_DIR!, name), "utf8").trim().split("\n"))
    .map((line) => JSON.parse(line) as Record<string, string>);

const delivery = (id: string) => saved().find((record) => record.type === "delivery" && record.id === id);

const example: Record<FieldRule["type"], string> = { text: "Some text", email: "", url: "example.com", textarea: "A question about the work", select: "" };
function filled(form: FormId, mark: string) {
  const values: Record<string, string> = { form, page: "/test/", consent: "yes" };
  for (const rule of forms[form] as readonly FieldRule[]) values[rule.name] = rule.type === "email" ? `${mark}@example.com` : rule.type === "select" ? rule.options![0] : example[rule.type];
  return { ...values, name: mark };
}

for (const form of Object.keys(forms) as FormId[]) {
  test(`the "${form}" form saves the lead, emails it and sends it to the CRM`, async ({ request }) => {
    const mark = `test-${form}`;
    const answer = await send(request, filled(form, mark));
    expect(answer.status()).toBe(200);
    expect((await answer.json()).ok).toBe(true);

    const lead = saved().find((record) => record.type === "lead" && record.name === mark)!;
    expect(lead).toMatchObject({ form, email: `${mark}@example.com` });
    await expect.poll(() => delivery(lead.id)).toMatchObject({ email: "sent", crm: "sent" });
    const { mails, crm } = await received(request);
    expect(mails.filter((mail) => mail.includes(lead.id))).toHaveLength(1);
    expect(crm.filter((record) => record.id === lead.id)).toHaveLength(1);
  });
}

test("a lead is kept, and the visitor is told the truth, when the email fails", async ({ request }) => {
  const answer = await send(request, filled("contact", "MAILDOWN"));
  expect(answer.status()).toBe(502);
  expect((await answer.json()).ok).toBe(false);
  const lead = saved().find((record) => record.name === "MAILDOWN")!;
  await expect.poll(() => delivery(lead.id)).toMatchObject({ email: "failed" });
});

test("a slow CRM does not keep the visitor waiting", async ({ request }) => {
  const started = Date.now();
  expect((await send(request, filled("contact", "SLOWCRM"))).status()).toBe(200);
  expect(Date.now() - started).toBeLessThan(2000);
  const lead = saved().find((record) => record.name === "SLOWCRM")!;
  await expect.poll(() => delivery(lead.id), { timeout: 10_000 }).toMatchObject({ email: "sent", crm: "sent" });
});

test("bad and hostile forms are refused and not saved", async ({ request }) => {
  const form = filled("contact", "must-not-be-saved");
  expect((await send(request, { ...form, email: "wrong" })).status()).toBe(422);
  expect((await send(request, { ...form, message: "" })).status()).toBe(422);
  expect((await send(request, { ...form, consent: "" })).status()).toBe(422);
  expect((await send(request, { ...form, company_fax: "1" })).status()).toBe(400);
  expect((await send(request, { ...form, form: "__proto__" })).status()).toBe(400);
  expect((await send(request, form, "/api/lead/", { origin: "https://evil.example" })).status()).toBe(403);
  expect((await send(request, { ...form, message: "x".repeat(30_000) })).status()).toBe(413);
  expect((await request.post("/api/lead/", { data: form, headers: headers() })).status()).toBe(415);
  expect(saved().filter((record) => record.name === "must-not-be-saved")).toHaveLength(0);
});

test("a visitor cannot add lines to the email headers", async ({ request }) => {
  const answer = await send(request, { ...filled("contact", "Header\r\nBcc: thief@example.com"), email: "header@example.com" });
  expect(answer.status()).toBe(200);
  const { mails } = await received(request);
  const mail = mails.find((text) => text.includes("header@example.com"))!;
  expect(mail.split("\n\n")[0]).not.toMatch(/^bcc:/im);
});

test("the newsletter adds an address once and gives the same answer twice", async ({ request }) => {
  const first = await send(request, { email: "reader@example.com" }, "/api/newsletter/");
  const second = await send(request, { email: "READER@example.com" }, "/api/newsletter/");
  expect([first.status(), second.status()]).toEqual([200, 200]);
  expect(await first.text()).toBe(await second.text());
  const file = readFileSync(path.join(process.env.TEST_LEADS_DIR!, "subscribers.jsonl"), "utf8");
  expect(file.match(/reader@example\.com/g)).toHaveLength(1);
});

test("nobody can read saved leads or settings through the website", async ({ request }) => {
  const day = new Date().toISOString().slice(0, 10);
  for (const address of ["/api/lead/", "/api/newsletter/", "/api/seo-check/", "/api/speed-check/"]) expect((await request.get(address)).status(), address).toBe(405);
  for (const address of [`/leads-${day}.jsonl`, `/leads/leads-${day}.jsonl`, "/subscribers.jsonl", "/.env", "/.git/config", "/package.json", "/config/facts.ts", "/..%2f.env", "/_next/image/?url=%2F.env&w=640&q=75", "/_next/image/?url=http%3A%2F%2F169.254.169.254%2F&w=640&q=75"]) {
    expect((await request.get(address)).status(), address).toBeGreaterThanOrEqual(400);
  }
});

test("the SEO checker never opens private addresses", async ({ request }) => {
  for (const url of ["http://localhost/", "http://127.0.0.1/", "http://169.254.169.254/latest/", "http://[::1]/", "http://2130706433/", "http://localhost.localdomain/", "http://example.com:3210/", "file:///etc/passwd"]) {
    const answer = await send(request, { url }, "/api/seo-check/");
    expect(answer.status(), url).toBe(422);
    expect((await answer.json()).report, url).toBeUndefined();
  }
});

test("the speed checker stays off without its key", async ({ request }) => {
  expect((await send(request, { url: "example.com" }, "/api/speed-check/")).status()).toBe(503);
});

test("every answer carries the security headers", async ({ request }) => {
  for (const address of ["/", "/contact/", "/no-such-page/"]) {
    const found = (await request.get(address)).headers();
    expect(found["content-security-policy"], address).toContain("default-src 'self'");
    expect(found["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(found["x-content-type-options"]).toBe("nosniff");
    expect(found["strict-transport-security"]).toBeTruthy();
    expect(found["x-powered-by"]).toBeUndefined();
  }
});
