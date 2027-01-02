"use client";

import { useEffect, useRef } from "react";
import { startedField, trapField, type FieldRule } from "@/lib/forms";
import type { Ui } from "@/content/en/ui";
import { useSend } from "./useSend";

interface Props {
  form: string;
  page: string;
  rules: readonly FieldRule[];
  /** Service that is chosen when the form opens. */
  service?: string;
  button: string;
  text: Ui["form"];
  replyTime: string | null;
  whatsapp: string | null;
}

const autoComplete: Record<string, string> = { name: "name", email: "email", url: "url" };

export function LeadForm({ form, page, rules, service, button, text, replyTime, whatsapp }: Props) {
  const { busy, result, send, markStart } = useSend(whatsapp ? text.failedWhatsApp : text.failed);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (result?.ok) done.current?.focus();
  }, [result]);

  if (result?.ok) {
    return (
      <div className="sent" ref={done} tabIndex={-1} role="status">
        <h3>{result.message}</h3>
        <p>
          <strong>{text.nextTitle}</strong>
        </p>
        <ol>
          {text.next.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        {replyTime && <p>{replyTime}</p>}
      </div>
    );
  }

  const errorText = (name: string) => {
    const code = result?.fields?.[name];
    return code ? text.errors[code as keyof typeof text.errors] : undefined;
  };
  const consentError = errorText("consent");

  return (
    <form action="/api/lead/" method="post" onSubmit={send} onFocus={markStart} noValidate className="lead-form">
      <input type="hidden" name="form" value={form} />
      <input type="hidden" name="page" value={page} />
      <input type="hidden" name={startedField} defaultValue="" />
      <div className="trap" aria-hidden="true">
        <label htmlFor="company-fax">Leave this empty</label>
        <input id="company-fax" name={trapField} tabIndex={-1} autoComplete="off" />
      </div>

      {rules.map((rule) => {
        const id = `field-${rule.name}`;
        const error = errorText(rule.name);
        const shared = {
          id,
          name: rule.name,
          required: rule.required,
          autoComplete: autoComplete[rule.name] ?? "off",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}-error` : undefined,
        };
        return (
          <div className="field" key={rule.name}>
            <label htmlFor={id}>
              {text.fields[rule.name]} {!rule.required && <span>({text.optional})</span>}
            </label>
            {rule.type === "textarea" ? (
              <textarea {...shared} maxLength={rule.max} rows={4} />
            ) : rule.type === "select" ? (
              <select {...shared} defaultValue={service ?? ""}>
                <option value="" disabled>
                  {text.choose}
                </option>
                {rule.options?.map((option) => (
                  <option key={option} value={option}>
                    {text.plans[option]}
                  </option>
                ))}
              </select>
            ) : (
              <input {...shared} maxLength={rule.max} type={rule.type === "email" ? "email" : "text"} inputMode={rule.type === "text" ? undefined : rule.type} />
            )}
            {error && (
              <p className="error" id={`${id}-error`}>
                {error}
              </p>
            )}
          </div>
        );
      })}

      <div className="consent">
        <input
          type="checkbox"
          id="field-consent"
          name="consent"
          value="yes"
          required
          aria-invalid={consentError ? true : undefined}
          aria-describedby={consentError ? "field-consent-error" : undefined}
        />
        <label htmlFor="field-consent">{text.consent}</label>
        <a href="/privacy/">{text.privacyLink}</a>
        {consentError && (
          <p className="error" id="field-consent-error">
            {consentError}
          </p>
        )}
      </div>

      <button type="submit" className="button" aria-disabled={busy}>
        {busy ? text.sending : button}
      </button>
      <p className="form-status" role="alert">
        {result?.message}
      </p>
    </form>
  );
}
