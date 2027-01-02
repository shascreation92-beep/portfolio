import { expect, test } from "@playwright/test";
import { ui } from "../../content/en/ui.ts";
import { toolSpec } from "../../lib/tool-specs.ts";
import { startValues } from "../../lib/tool-form.ts";

test.beforeEach(async ({ context }, info) => {
  // Each test counts as another visitor, so the spam limit of one does not stop the next.
  await context.setExtraHTTPHeaders({ "x-forwarded-for": `page-${info.testId}-${info.retry}` });
});

for (const [name, size] of [["computer", { width: 1366, height: 768 }], ["phone", { width: 390, height: 740 }]] as const) {
  test(`the menu opens, leads to a service and closes with Escape on a ${name}`, async ({ page }) => {
    await page.setViewportSize(size);
    await page.goto("/");
    const menu = page.locator("details.menu");
    const button = menu.locator("summary");
    await button.focus();
    await page.keyboard.press("Enter");
    await expect(menu.locator(".menu-services a")).toHaveCount(9);
    await expect(page.getByRole("navigation").getByRole("link", { name: /free tools/i }).first()).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).not.toHaveAttribute("open");
    await expect(button).toBeFocused();
    await button.click();
    await menu.locator(".menu-services a").first().click();
    await expect(page).toHaveURL(/shopify-seo/);
    await expect(menu).not.toHaveAttribute("open");
  });
}

test("the guides filter finds a guide, and one topic is open at a time", async ({ page }) => {
  await page.goto("/guides/");
  const topics = page.locator("details.topic");
  await topics.nth(0).locator("summary").click();
  await topics.nth(1).locator("summary").click();
  await expect(page.locator("details.topic[open]")).toHaveCount(1);
  const search = page.getByRole("searchbox");
  await search.fill("arabic shopify");
  await expect(page.locator("[data-item]:visible")).toHaveCount(1);
  await search.fill("zzzz");
  await expect(page.locator(".directory [role=status]")).toHaveText(ui.directory.none);
  await search.fill("");
  await expect(page.locator("details.topic[open]")).toHaveCount(0);
});

test("every calculator and generator shows its answer and reacts to typing", async ({ page, request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const addresses = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname).filter((path) => path.startsWith("/tools/") && path !== "/tools/");
  let tested = 0;
  for (const address of addresses) {
    await page.goto(address);
    const form = page.locator("form[data-tool]");
    if ((await form.count()) === 0) continue;
    const id = (await form.getAttribute("data-tool"))!;
    const spec = toolSpec(id);
    const answer = async () => form.locator('[data-part="error"], [data-part="main"], [data-part="rows"], [data-part="output"]').allTextContents();
    const before = (await answer()).join("|");
    const start = spec.run(startValues(spec));
    for (const text of [start.error, start.main?.[1], start.output]) if (text) expect(before, address).toContain(text);
    const number = spec.fields.find((field) => field.type === "number");
    const typed = number ?? spec.fields.find((field) => field.type !== "select" && field.type !== "check")!;
    await form.locator(`[name="${typed.id}"]`).fill(number ? "7" : "https://example.com/new");
    expect((await answer()).join("|"), `${address} did not react`).not.toBe(before);
    tested++;
  }
  expect(tested).toBeGreaterThanOrEqual(10);
});

test("the contact form names what is missing, keeps what was typed, then confirms", async ({ page }) => {
  await page.goto("/contact/");
  const form = page.locator("form.lead-form");
  await form.locator("[name=name]").fill("Browser Test");
  // A form sent within two seconds counts as spam.
  await page.waitForTimeout(2100);
  await form.locator("button[type=submit]").click();
  await expect(form.locator("[name=email]")).toHaveAttribute("aria-invalid", "true");
  await expect(form.locator("[name=name]")).toHaveValue("Browser Test");
  await form.locator("[name=email]").fill("browser@example.com");
  await form.locator("[name=message]").fill("Hello from the test");
  await form.locator("button[type=submit]").click();
  await expect(form.locator("#field-consent-error")).toBeVisible();
  await form.locator("[name=consent]").check();
  await form.locator("button[type=submit]").click();
  await expect(page.locator(".sent")).toBeFocused();
});

test("the contact form does not claim success when sending fails", async ({ page }) => {
  await page.route("**/api/lead/", (route) => route.abort());
  await page.goto("/contact/");
  const form = page.locator("form.lead-form");
  await form.locator("button[type=submit]").click();
  await expect(form.locator("[role=alert]")).toHaveText(ui.form.failed);
  await expect(page.locator(".sent")).toHaveCount(0);
});

test("the newsletter form confirms", async ({ page }) => {
  await page.goto("/");
  await page.locator("#newsletter-email").fill("newsletter-browser@example.com");
  await page.waitForTimeout(2100);
  await page.locator(".newsletter button").click();
  await expect(page.locator(".newsletter [role=status]")).not.toBeEmpty();
  await expect(page.locator("#newsletter-email")).toHaveCount(0);
});

test("the SEO checker shows a report, and a clear message for an address it refuses", async ({ page }) => {
  await page.goto("/tools/seo-checker/");
  await page.locator("#checker-url").fill("localhost");
  await page.locator(".checker button").click();
  await expect(page.locator(".checker [role=alert]")).not.toBeEmpty();
  await page.route("**/api/seo-check/", (route) =>
    route.fulfill({ json: { message: "", report: { url: "https://example.com/", findings: [{ level: "fix", title: "No title", text: "Add one." }] } } }),
  );
  await page.locator(".checker button").click();
  await expect(page.locator(".checker-report")).toBeFocused();
  await expect(page.locator(".checker-fix li")).toHaveText(/No title/);
});

test("the site works without JavaScript", async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL, extraHTTPHeaders: { "x-forwarded-for": "no-script" } });
  const page = await context.newPage();
  await page.goto("/contact/");
  await page.locator("details.menu summary").click();
  await expect(page.locator(".menu-services a").first()).toBeVisible();
  await page.locator("details.menu summary").click();
  const form = page.locator("form.lead-form");
  await form.locator("[name=name]").fill("No Script");
  await form.locator("[name=email]").fill("noscript@example.com");
  await form.locator("[name=message]").fill("Sent without JavaScript");
  await form.locator("[name=consent]").check();
  await form.locator("button[type=submit]").click();
  await expect(page.locator("body")).toContainText(/thank|got|received/i);
  await context.close();
});
