import { ui } from "@/content/en/ui";
import { isEmail } from "@/lib/forms";
import { readForm, reply } from "@/lib/http";
import { emailOwner } from "@/lib/notify";
import { isSubscribed, saveRecord } from "@/lib/store";
import { looksLikeSpam } from "@/lib/submission";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const text = ui.newsletter;
  const data = await readForm(request);
  if (data === 429) return reply(request, 429, ui.form.tooMany);
  if (typeof data === "number") return reply(request, data, text.failed);
  if (looksLikeSpam(data)) return reply(request, 400, ui.form.blocked);

  const email = (data.get("email") ?? "").trim().toLowerCase();
  if (!isEmail(email)) return reply(request, 422, ui.form.errors.email, { fields: { email: "email" } });

  try {
    // The same answer for a new and a known address, so the page does not say who is on the list.
    if (!(await isSubscribed(email))) {
      const receivedAt = new Date().toISOString();
      await emailOwner({ subject: "New guide subscriber", text: `email: ${email}\nreceivedAt: ${receivedAt}`, replyTo: email });
      await saveRecord("subscribers", { type: "active", email, receivedAt, consent: text.consent });
    }
  } catch (error) {
    console.error("Subscriber not added", { error });
    return reply(request, 503, text.failed);
  }
  return reply(request, 200, text.sent);
}
