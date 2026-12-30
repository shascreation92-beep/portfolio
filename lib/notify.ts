import nodemailer from "nodemailer";
import { site } from "@/config/site";

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

export async function emailOwner(message: { subject: string; text: string; replyTo?: string }) {
  const port = Number(process.env.SMTP_PORT ?? 587);
  const transport = nodemailer.createTransport({
    host: required("SMTP_HOST"),
    port,
    secure: port === 465,
    // Test servers without encryption must be allowed on purpose.
    requireTLS: port !== 465 && process.env.SMTP_ALLOW_PLAIN !== "yes",
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: required("SMTP_PASS") } : undefined,
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });
  await transport.sendMail({
    from: { name: `${site.name} website`, address: required("LEAD_FROM") },
    to: required("LEAD_TO"),
    replyTo: message.replyTo,
    subject: message.subject.replace(/\s+/g, " ").slice(0, 180),
    text: message.text,
  });
}

/** Returns "off" when no CRM is connected yet. */
export async function sendToCrm(record: Record<string, unknown>): Promise<"off" | "sent"> {
  const endpoint = process.env.CRM_WEBHOOK_URL;
  if (!endpoint) return "off";
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(record),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`CRM answered ${response.status}`);
  return "sent";
}
