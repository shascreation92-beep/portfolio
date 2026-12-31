/** Run on the server before a new version goes live: can it save a lead, and does the mail login work? */
import { access, constants, mkdir } from "node:fs/promises";
import nodemailer from "nodemailer";

const env = process.env;
const missing = ["LEADS_DIR", "SMTP_HOST", "LEAD_FROM", "LEAD_TO"].filter((name) => !env[name]);
if (missing.length > 0) {
  console.error(`Missing server settings: ${missing.join(", ")}`);
  process.exit(1);
}

try {
  await mkdir(env.LEADS_DIR, { recursive: true, mode: 0o700 });
  await access(env.LEADS_DIR, constants.W_OK);
} catch (error) {
  console.error(`Cannot write to LEADS_DIR (${env.LEADS_DIR}): ${error.message}`);
  process.exit(1);
}

const port = Number(env.SMTP_PORT || 587);
try {
  await nodemailer
    .createTransport({
      host: env.SMTP_HOST,
      port,
      secure: port === 465,
      requireTLS: port !== 465 && env.SMTP_ALLOW_PLAIN !== "yes",
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
      connectionTimeout: 10_000,
    })
    .verify();
} catch (error) {
  console.error(`The mail server did not accept the login: ${error.message}`);
  process.exit(1);
}
console.log("The lead folder is writable and the mail server accepts the login.");
