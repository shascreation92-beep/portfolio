import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { defineConfig } from "@playwright/test";

/** Tests the finished production build, with a stand-in mail server and CRM. Nothing leaves this machine. */
const port = 3210;
const services = 3211;
process.env.TEST_SERVICES = `http://127.0.0.1:${services}`;
process.env.TEST_LEADS_DIR ??= mkdtempSync(path.join(tmpdir(), "nexven-test-leads-"));

export default defineConfig({
  testDir: "tests/site",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  workers: 4,
  reporter: process.env.CI ? [["github"], ["list"]] : "line",
  use: { baseURL: `http://localhost:${port}`, launchOptions: { executablePath: process.env.CHROME_PATH }, contextOptions: { reducedMotion: "reduce" } },
  webServer: [
    { command: "node tests/site/stand-ins.mjs", url: `http://127.0.0.1:${services}/`, env: { PORT: String(services), SMTP_TEST_PORT: "3212" } },
    {
      command: `npm start -- -p ${port}`,
      url: `http://localhost:${port}/`,
      env: {
        LEADS_DIR: process.env.TEST_LEADS_DIR,
        SMTP_HOST: "127.0.0.1",
        SMTP_PORT: "3212",
        SMTP_ALLOW_PLAIN: "yes",
        LEAD_FROM: "site@example.com",
        LEAD_TO: "owner@example.com",
        CRM_WEBHOOK_URL: `http://127.0.0.1:${services}/crm`,
        PAGESPEED_API_KEY: "",
      },
    },
  ],
});
