import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";

const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
/** Every address that is meant to be online. To add or remove a page on purpose, run `npm run test:addresses` and commit the file. */
const expected = readFileSync(new URL("addresses.txt", import.meta.url), "utf8").trim().split("\n");
const phone = { width: 360, height: 740 };
const groups = 8;

test("no page has disappeared from the site, and no draft has slipped in", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname).sort();
  expect(listed).toEqual(expected);
});

// Pages are checked in groups, so each group runs side by side with the others.
for (let group = 0; group < groups; group++) {
  test(`pages load without errors, fit a phone and pass the accessibility check, group ${group + 1} of ${groups}`, async ({ browser, baseURL }) => {
    test.setTimeout(240_000);
    const context = await browser.newContext({ viewport: phone, bypassCSP: false, baseURL });
    const page = await context.newPage();
    const problems: string[] = [];
    let address = "";
    page.on("console", (message) => message.type() === "error" && problems.push(`${address} console: ${message.text()}`));
    page.on("pageerror", (error) => problems.push(`${address} error: ${error.message}`));
    page.on("request", (request) => {
      if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== baseURL) problems.push(`${address} loads from another website: ${request.url()}`);
    });
    page.on("response", (response) => response.status() >= 400 && problems.push(`${address} ${response.status()}: ${response.url()}`));

    for (address of expected.filter((_, index) => index % groups === group)) {
      await page.goto(address, { waitUntil: "load" });
      const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (wide > 0) problems.push(`${address} is ${wide}px too wide for a phone`);
      const found = (await page.evaluate(`${axe};axe.run(document, { resultTypes: ["violations"] }).then((result) => result.violations.map((item) => item.id + " " + item.nodes[0].target))`)) as string[];
      problems.push(...found.map((item) => `${address} accessibility: ${item}`));
    }
    await context.close();
    expect(problems).toEqual([]);
  });
}

test("an unknown address answers 404 with a way back", async ({ page }) => {
  const answer = await page.goto("/no-such-page/");
  expect(answer!.status()).toBe(404);
  await expect(page.locator("main a[href='/']").first()).toBeVisible();
});

for (const address of ["/", "/services/", "/guides/", "/free-seo-audit/"]) {
  test(`${address} does not jump while it loads on a slow phone`, async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 823 });
    const network = await page.context().newCDPSession(page);
    await network.send("Network.enable");
    await network.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 204_800, uploadThroughput: 96_000 });
    await page.addInitScript(() => {
      const store = window as unknown as { shift: number };
      store.shift = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) store.shift += (entry as unknown as { value: number }).value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    await page.goto(address);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => (window as unknown as { shift: number }).shift)).toBeLessThan(0.1);
  });
}
