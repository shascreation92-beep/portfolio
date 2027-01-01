import type { Ui } from "@/content/en/ui";
import { isFieldShown, startValues } from "@/lib/tool-form";
import { toolSpec } from "@/lib/tool-specs";
import { StartTools } from "./StartTools";

/** Drawn on the server with its example filled in. lib/start-tools.ts makes it answer to changes. */
export function ToolForm({ id, text }: { id: string; text: Ui["toolForm"] }) {
  const spec = toolSpec(id);
  const values = startValues(spec);
  const { error, main, rows = [], notes = [], output } = spec.run(values);

  return (
    <form className={output === undefined ? "calculator tool-form" : "calculator tool-form generator"} data-tool={id} autoComplete="off">
      <div className="calculator-inputs">
        {spec.fields.map((field) => {
          const shared = { id: `${id}-${field.id}`, name: field.id, "aria-describedby": field.hint ? `${id}-${field.id}-hint` : undefined };
          const hint = field.hint && (
            <p className="hint" id={`${id}-${field.id}-hint`}>
              {field.hint}
            </p>
          );
          if (field.type === "check") {
            return (
              <div className="field check" key={field.id}>
                <label htmlFor={shared.id}>
                  <input {...shared} type="checkbox" defaultChecked={field.start === "yes"} /> {field.label}
                </label>
                {hint}
              </div>
            );
          }
          return (
            <div className="field" key={field.id} hidden={!isFieldShown(field, values)}>
              <label htmlFor={shared.id}>{field.label}</label>
              {field.type === "select" ? (
                <select {...shared} defaultValue={field.start}>
                  {field.options!.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              ) : field.type === "textarea" ? (
                <textarea {...shared} rows={4} defaultValue={field.start} />
              ) : field.type === "number" ? (
                <input {...shared} type="number" inputMode="decimal" min={0} max={field.max} step="any" defaultValue={field.start} />
              ) : (
                <input {...shared} type={field.type} defaultValue={field.start} />
              )}
              {hint}
            </div>
          );
        })}
      </div>
      <div className="calculator-result" aria-live="polite">
        <p data-part="error" className="tool-error" hidden={!error}>
          {error}
        </p>
        <p data-part="main" className="calculator-main" hidden={!main}>
          {main && (
            <>
              <span>{main[0]}</span>
              <strong>{main[1]}</strong>
            </>
          )}
        </p>
        <dl data-part="rows" hidden={rows.length === 0}>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <div data-part="code" hidden={output === undefined}>
          <pre tabIndex={0} aria-label={text.output}>
            <code data-part="output">{output}</code>
          </pre>
          <button type="button" className="button quiet" data-part="copy">
            {text.copy}
          </button>{" "}
          <span data-part="copied" role="status" data-done={text.copied} data-failed={text.copyFailed} />
        </div>
        <ul data-part="notes" className="tool-notes" hidden={notes.length === 0}>
          {notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
        <noscript>{text.needsScript}</noscript>
      </div>
      <StartTools />
    </form>
  );
}
