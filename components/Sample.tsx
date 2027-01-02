import { isPreview } from "@/config/site";
import { ui } from "@/content/en/ui";
import { samples, type SampleId } from "@/content/samples";

export function SampleBlock({ id }: { id: SampleId }) {
  if (!isPreview) throw new Error(`Sample "${id}" would go live. Remove it or replace it with real content.`);
  const { kind, text, needed } = samples[id];
  const parts = text.split(", ");
  return (
    <figure className={`sample sample-${kind}`} data-sample={id}>
      <span className="tag">{ui.sample}</span>
      {kind === "review" && <blockquote>{text}</blockquote>}
      {kind === "case" && <p>{text}</p>}
      {(kind === "logos" || kind === "numbers" || kind === "report") && (
        <ul>
          {parts.map((part) => (
            <li key={part}>{part}</li>
          ))}
        </ul>
      )}
      {kind === "person" && (
        <p>
          <span className="avatar" aria-hidden="true" />
          {text}
        </p>
      )}
      <figcaption>Needed: {needed}</figcaption>
    </figure>
  );
}
