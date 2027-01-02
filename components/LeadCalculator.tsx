"use client";

import { useState } from "react";
import type { Ui } from "@/content/en/ui";
import { leadFields, leadMath, type LeadField, type LeadInput } from "@/lib/lead-math";

type Text = Ui["calculator"];

const whole = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const exact = new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 });
const show = (value: number | null) => (value === null ? "–" : (Math.abs(value) >= 1000 ? whole : exact).format(value));

export function LeadCalculator({ text }: { text: Text }) {
  const [values, setValues] = useState<Record<LeadField, string>>(text.example);
  const numbers = Object.fromEntries(leadFields.map((field) => [field, values[field].trim() === "" ? NaN : Number(values[field])])) as LeadInput;
  const result = leadMath(numbers);

  const rows = result && [
    [text.results.costPerLead, show(result.costPerLead)],
    [text.results.breakEvenPerLead, show(result.breakEvenPerLead)],
    [text.results.customers, show(result.customers)],
    [text.results.costPerCustomer, show(result.costPerCustomer)],
    [text.results.returned, show(result.returned)],
  ];

  return (
    <div className="calculator">
      <div className="calculator-inputs">
        {leadFields.map((field) => (
          <div className="field" key={field}>
            <label htmlFor={`calc-${field}`}>{text.fields[field]}</label>
            <input
              id={`calc-${field}`}
              type="number"
              inputMode="decimal"
              min={0}
              max={field === "closeRate" ? 100 : undefined}
              step="any"
              autoComplete="off"
              value={values[field]}
              onChange={(event) => setValues({ ...values, [field]: event.target.value })}
            />
          </div>
        ))}
      </div>
      <div className="calculator-result" role="status">
        {result && rows ? (
          <>
            <p className="calculator-main">
              <span>{result.left < 0 ? text.loss : text.left}</span>
              <strong>{show(Math.abs(result.left))}</strong>
            </p>
            <dl>
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </>
        ) : (
          <p>{text.invalid}</p>
        )}
      </div>
    </div>
  );
}
