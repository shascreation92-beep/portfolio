import type { Ui } from "@/content/en/ui";

export interface CheckQuestion {
  id: string;
  question: string;
  /** Shown when the visitor picks "No" or "Not sure". */
  fix: string;
}

/** Works without a script: the style sheet shows the fix when "No" or "Not sure" is picked. Nothing is sent. */
export function SelfCheck({ items, text }: { items: CheckQuestion[]; text: Ui["selfCheck"] }) {
  return (
    <form className="self-check" autoComplete="off">
      <ol>
        {items.map(({ id, question, fix }) => (
          <li key={id}>
            <fieldset>
              <legend>{question}</legend>
              <div className="self-check-options">
                {(["yes", "no", "unsure"] as const).map((value) => (
                  <label key={value}>
                    <input type="radio" name={id} value={value} />
                    {text[value]}
                  </label>
                ))}
              </div>
              <p className="self-check-fix">{fix}</p>
              <p className="self-check-ok">{text.ok}</p>
            </fieldset>
          </li>
        ))}
      </ol>
      <button type="reset" className="button quiet">
        {text.reset}
      </button>
    </form>
  );
}
