import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

interface Answer<Report> {
  message: string;
  report?: Report;
}

/** Sends one address to a checker on the server and moves the focus to the report. */
export function useChecker<Report>(api: string, seconds: number, failedMessage: string) {
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<Answer<Report> | null>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (answer?.report) result.current?.focus();
  }, [answer]);

  async function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const body = new URLSearchParams({ url: String(new FormData(event.currentTarget).get("url") ?? "") });
    setBusy(true);
    setAnswer(null);
    let next: Answer<Report>;
    try {
      const response = await fetch(api, { method: "POST", headers: { accept: "application/json" }, body, signal: AbortSignal.timeout(seconds * 1000) });
      next = (await response.json()) as Answer<Report>;
    } catch {
      next = { message: failedMessage };
    }
    setBusy(false);
    setAnswer(next);
  }

  return { busy, check, result, report: answer?.report, message: answer?.report ? undefined : answer?.message };
}

interface FormProps {
  id: string;
  label: string;
  placeholder: string;
  button: string;
  busyButton: string;
  busy: boolean;
  message?: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  children?: ReactNode;
}

export function CheckerForm({ id, label, placeholder, button, busyButton, busy, message, onSubmit, children }: FormProps) {
  return (
    <form className="checker-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor={id}>{label}</label>
        <input id={id} name="url" type="text" inputMode="url" autoComplete="url" maxLength={300} required placeholder={placeholder} />
      </div>
      <button type="submit" className="button" aria-disabled={busy}>
        {busy ? busyButton : button}
      </button>
      <p className="form-status" role="alert">
        {message}
      </p>
      {children}
    </form>
  );
}
