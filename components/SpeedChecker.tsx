"use client";

import type { Ui } from "@/content/en/ui";
import type { SpeedReport } from "@/lib/speed";
import { CheckerForm, useChecker } from "./useChecker";

export function SpeedChecker({ text, label, placeholder }: { text: Ui["speed"]; label: string; placeholder: string }) {
  const { busy, check, result, report, message } = useChecker<SpeedReport>("/api/speed-check/", 100, text.failed);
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
      <CheckerForm id="speed-url" label={label} placeholder={placeholder} button={text.button} busyButton={text.measuring} busy={busy} message={message} onSubmit={check} />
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
