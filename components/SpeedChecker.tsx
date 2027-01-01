"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Ui } from "@/content/en/ui";
import type { SpeedReport } from "@/lib/speed";

interface Answer {
  message: string;
  report?: SpeedReport;
}

export function SpeedChecker({ text, label, placeholder }: { text: Ui["speed"]; label: string; placeholder: string }) {
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<Answer | null>(null);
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
    let next: Answer;
    try {
      const response = await fetch("/api/speed-check/", { method: "POST", headers: { accept: "application/json" }, body, signal: AbortSignal.timeout(100_000) });
      next = (await response.json()) as Answer;
    } catch {
      next = { message: text.failed };
    }
    setBusy(false);
    setAnswer(next);
  }

  const report = answer?.report;
  const list = (items: SpeedReport["lab"]) => (
    <dl>
      {items.map(({ metric, value, rating }) => (
        <div key={metric}>
          <dt>{text.metrics[metric]}</dt>
          <dd>
            {value}, {text.ratings[rating].toLowerCase()}
          </dd>
        </div>
      ))}
    </dl>
  );

  return (
    <div className="checker">
      <form className="checker-form" onSubmit={check} noValidate>
        <div className="field">
          <label htmlFor="speed-url">{label}</label>
          <input id="speed-url" name="url" type="text" inputMode="url" autoComplete="url" maxLength={300} required placeholder={placeholder} />
        </div>
        <button type="submit" className="button" aria-disabled={busy}>
          {busy ? text.measuring : text.button}
        </button>
        <p className="form-status" role="alert">
          {!report && answer?.message}
        </p>
      </form>
      {report && (
        <div className="checker-report calculator-result" ref={result} tabIndex={-1}>
          <h3>{text.resultFor}</h3>
          <p className="checker-url">{report.url}</p>
          <p className="calculator-main">
            <span>{text.score}</span>
            <strong>{report.score}</strong>
          </p>
          <h4>{text.field}</h4>
          {report.field.length > 0 ? list(report.field) : <p>{text.noField}</p>}
          <h4>{text.lab}</h4>
          {list(report.lab)}
        </div>
      )}
    </div>
  );
}
