import { isPreview } from "@/config/site";
import { ui } from "@/content/en/ui";
import { resultFields, type Result } from "@/lib/result";

const blanks: Result = {
  client: "[Client name and town]",
  problem: "[What was wrong]",
  work: "[Three to five tasks]",
  before: "[Real number] calls or bookings a month",
  after: "[Real number] calls or bookings a month",
  period: "[Start month] to [end month]",
};

/** A real result, or an empty sample that shows in the preview only. */
export function ResultCard({ result }: { result: Result | null }) {
  if (!result && !isPreview) throw new Error("A sample result would go live. Fill in a real one or leave the section out.");
  const values = result ?? blanks;
  return (
    <figure className={result ? "result-card" : "result-card sample"} data-sample={result ? undefined : "industry-result"}>
      {!result && <span className="tag">{ui.sample}</span>}
      <dl>
        {(Object.keys(resultFields) as (keyof Result)[]).map((name) => (
          <div key={name}>
            <dt>{resultFields[name]}</dt>
            <dd>{values[name]}</dd>
          </div>
        ))}
      </dl>
      {!result && <figcaption>Needed: one real client in this industry, the numbers from before and after, and written permission</figcaption>}
    </figure>
  );
}
