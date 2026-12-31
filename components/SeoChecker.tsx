"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Ui } from "@/content/en/ui";
import type { Level, Report } from "@/lib/seo-check";

interface Answer {
  message: string;
  report?: Report;
}

const levels: Level[] = ["fix", "look", "fine"];

export function SeoChecker({ text }: { text: Ui["checker"] }) {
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
      const response = await fetch("/api/seo-check/", { method: "POST", headers: { accept: "application/json" }, body, signal: AbortSignal.timeout(30_000) });
      next = (await response.json()) as Answer;
    } catch {
      next = { message: text.problems.unreachable };
    }
    setBusy(false);
    setAnswer(next);
  }

  const report = answer?.report;
  return (
    <div className="checker">
      <form className="checker-form" onSubmit={check} noValidate>
        <div className="field">
          <label htmlFor="checker-url">{text.label}</label>
          <input id="checker-url" name="url" type="text" inputMode="url" autoComplete="url" maxLength={300} required placeholder={text.placeholder} />
        </div>
        <button type="submit" className="button" aria-disabled={busy}>
          {busy ? text.checking : text.button}
        </button>
        <p className="form-status" role="alert">
          {!report && answer?.message}
        </p>
        <noscript>
          <p>{text.needsScript}</p>
        </noscript>
      </form>
      {report && (
        <div className="checker-report" ref={result} tabIndex={-1}>
          <h3>{text.resultFor}</h3>
          <p className="checker-url">{report.url}</p>
          {levels.map((level) => {
            const items = report.findings.filter((finding) => finding.level === level);
            return items.length > 0 ? (
              <section key={level} className={`checker-${level}`}>
                <h4>
                  {text.levels[level]} ({items.length})
                </h4>
                <ul>
                  {items.map((item) => (
                    <li key={item.title}>
                      <strong>{item.title}</strong>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null;
          })}
        </div>
      )}
    </div>
  );
}
