"use client";

import { startedField, trapField } from "@/lib/forms";
import type { Ui } from "@/content/en/ui";
import { useSend } from "./useSend";

export function NewsletterForm({ text, sending }: { text: Ui["newsletter"]; sending: string }) {
  const { busy, result, send, markStart } = useSend(text.failed);

  return (
    <div className="newsletter">
      <h2>{text.title}</h2>
      {!result?.ok && (
        <form action="/api/newsletter/" method="post" onSubmit={send} onFocus={markStart} noValidate>
          <input type="hidden" name={startedField} defaultValue="" />
          <div className="trap" aria-hidden="true">
            <label htmlFor="newsletter-fax">Leave this empty</label>
            <input id="newsletter-fax" name={trapField} tabIndex={-1} autoComplete="off" />
          </div>
          <label htmlFor="newsletter-email">{text.label}</label>
          <div className="row">
            <input
              id="newsletter-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={200}
              aria-invalid={result?.fields?.email ? true : undefined}
              aria-describedby="newsletter-note"
            />
            <button type="submit" className="button" aria-disabled={busy}>
              {busy ? sending : text.button}
            </button>
          </div>
          <p id="newsletter-note">
            {text.consent} <a href="/privacy/">Privacy policy</a>
          </p>
        </form>
      )}
      <p className="form-status" role={result?.ok ? "status" : "alert"}>
        {result?.message}
      </p>
    </div>
  );
}
