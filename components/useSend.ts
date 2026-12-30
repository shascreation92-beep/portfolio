"use client";

import { useRef, useState, type FormEvent } from "react";
import { startedField } from "@/lib/forms";

interface Result {
  ok: boolean;
  message: string;
  fields?: Record<string, string>;
}

/** Posts a form and reports what the server really answered. */
export function useSend(failedMessage: string) {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const started = useRef(0);

  const markStart = () => {
    if (!started.current) started.current = Date.now();
  };

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const body = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      if (typeof value === "string") body.set(key, value);
    });
    body.set(startedField, String(started.current));
    setBusy(true);
    setResult(null);
    let outcome: Result;
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { accept: "application/json" },
        body,
        signal: AbortSignal.timeout(45_000),
      });
      const data = (await response.json()) as Result;
      // The server gives no reason for a plain failure, so the page adds the other way to reach us.
      outcome = response.status >= 500 ? { ok: false, message: failedMessage } : { ...data, ok: response.ok && data.ok };
    } catch {
      outcome = { ok: false, message: failedMessage };
    }
    setBusy(false);
    setResult(outcome);
    const firstError = outcome.fields && form.elements.namedItem(Object.keys(outcome.fields)[0]);
    if (firstError instanceof HTMLElement) firstError.focus();
  }

  return { busy, result, send, markStart };
}
