import { randomUUID } from "node:crypto";
import { after } from "next/server";
import { ui } from "@/content/en/ui";
import { isFormId } from "@/lib/forms";
import { readForm, reply } from "@/lib/http";
import { emailOwner, sendToCrm } from "@/lib/notify";
import { saveRecord } from "@/lib/store";
import { checkSubmission } from "@/lib/submission";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const text = ui.form;
  const data = await readForm(request);
  if (data === 429) return reply(request, 429, text.tooMany);
  if (typeof data === "number") return reply(request, data, text.failed);

  const form = data.get("form") ?? "";
  if (!isFormId(form)) return reply(request, 400, text.failed);

  const checked = checkSubmission(form, data);
  if (!checked.ok) {
    if (checked.reason === "consent") return reply(request, 422, text.consentMissing, { fields: { consent: "consent" } });
    if (checked.reason === "fields") return reply(request, 422, text.checkFields, { fields: checked.fields });
    return reply(request, 400, text.blocked);
  }

  const service = text.plans[checked.values.plan];
  const id = randomUUID();
  const lead = {
    id,
    receivedAt: new Date().toISOString(),
    form,
    page: (data.get("page") ?? "").slice(0, 200),
    ...(service && { service }),
    ...checked.values,
    consent: text.consent,
  };

  try {
    await saveRecord("leads", { type: "lead", ...lead });
  } catch (error) {
    console.error("Lead not saved", { id, error });
    return reply(request, 503, text.failed);
  }

  const crmSent = sendToCrm(lead).catch((error) => {
    console.error("Lead saved, CRM failed", { id, error });
    return "failed";
  });
  const emailSent = await emailOwner({
    subject: `New ${form} request${service ? `, ${service},` : ""} from ${checked.values.name}`,
    replyTo: checked.values.email,
    text: Object.entries(lead)
      .map(([key, value]) => `${key}: ${value}`)
      .join("\n"),
  }).then(
    () => true,
    (error) => {
      console.error("Lead saved, email failed", { id, error });
      return false;
    },
  );

  // The answer does not depend on the CRM, so a slow one must not keep the visitor waiting.
  after(async () => {
    const status = { type: "delivery", id, email: emailSent ? "sent" : "failed", crm: await crmSent };
    await saveRecord("leads", status).catch((error) => console.error("Delivery status not saved", { id, error }));
  });

  // Without the email nobody knows about the lead, so the visitor must not be told it arrived.
  if (!emailSent) return reply(request, 502, text.failed);
  return reply(request, 200, text.sent);
}
