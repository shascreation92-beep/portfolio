import { forms, isEmail, normaliseUrl, startedField, trapField, type FieldRule, type FormId } from "./forms.ts";

export type FieldError = "required" | "email" | "url" | "too-long" | "choice";

export type Checked =
  | { ok: true; values: Record<string, string> }
  | { ok: false; reason: "spam" }
  | { ok: false; reason: "consent" }
  | { ok: false; reason: "fields"; fields: Record<string, FieldError> };

const minimumFillTimeMs = 2000;
const maximumLinks = 5;

export function looksLikeSpam(data: URLSearchParams, now = Date.now()) {
  if (data.get(trapField)) return true;
  // Filled in by script. Visitors without JavaScript send it empty and are checked by the other rules.
  const started = Number(data.get(startedField));
  if (started > 0 && now - started < minimumFillTimeMs) return true;
  return (data.get("message") ?? "").split(/https?:\/\//i).length - 1 > maximumLinks;
}

function clean(raw: string, rule: FieldRule) {
  const withoutControls = raw.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "");
  return (rule.type === "textarea" ? withoutControls : withoutControls.replace(/\s+/g, " ")).trim();
}

export function checkSubmission(form: FormId, data: URLSearchParams, now = Date.now()): Checked {
  if (looksLikeSpam(data, now)) return { ok: false, reason: "spam" };

  const values: Record<string, string> = {};
  const errors: Record<string, FieldError> = {};

  for (const rule of forms[form] as readonly FieldRule[]) {
    const value = clean(data.get(rule.name) ?? "", rule);
    if (!value) {
      if (rule.required) errors[rule.name] = "required";
      continue;
    }
    if (value.length > rule.max) {
      errors[rule.name] = "too-long";
    } else if (rule.type === "email" && !isEmail(value)) {
      errors[rule.name] = "email";
    } else if (rule.type === "url") {
      const url = normaliseUrl(value);
      if (url) values[rule.name] = url;
      else errors[rule.name] = "url";
    } else if (rule.options && !rule.options.includes(value)) {
      errors[rule.name] = "choice";
    } else {
      values[rule.name] = value;
    }
  }

  if (Object.keys(errors).length > 0) return { ok: false, reason: "fields", fields: errors };
  if (data.get("consent") !== "yes") return { ok: false, reason: "consent" };
  return { ok: true, values };
}
