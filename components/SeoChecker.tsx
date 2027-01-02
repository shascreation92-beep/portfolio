"use client";

import type { Ui } from "@/content/en/ui";
import type { Level, Report } from "@/lib/seo-check";
import { CheckerForm, useChecker } from "./useChecker";

const levels: Level[] = ["fix", "look", "fine"];

export function SeoChecker({ text }: { text: Ui["checker"] }) {
  const { busy, check, result, report, message } = useChecker<Report>("/api/seo-check/", 30, text.problems.unreachable);
  return (
    <div className="checker">
      <CheckerForm id="checker-url" label={text.label} placeholder={text.placeholder} button={text.button} busyButton={text.checking} busy={busy} message={message} onSubmit={check}>
        <noscript>
          <p>{text.needsScript}</p>
        </noscript>
      </CheckerForm>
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
