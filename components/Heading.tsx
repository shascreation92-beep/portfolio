/** Keeps a word such as "E-commerce" on one line. Browsers break at the hyphen otherwise. */
const whole = (text: string) =>
  text.split(/(\S*\w-\w\S*)/).map((part, index) =>
    index % 2 ? (
      <span key={index} className="whole">
        {part}
      </span>
    ) : (
      part
    ),
  );

/** Splits a heading so its last words, or the given phrase, carry the brand gradient. */
export function GradientText({ text, phrase }: { text: string; phrase?: string }) {
  const words = text.split(" ");
  const marked = phrase ?? words.slice(words.length > 3 ? -2 : -1).join(" ");
  const start = text.lastIndexOf(marked);
  if (start < 0) throw new Error(`"${marked}" is not in the heading "${text}"`);
  return (
    <>
      {whole(text.slice(0, start))}
      <span className="grad">{whole(marked)}</span>
      {whole(text.slice(start + marked.length))}
    </>
  );
}
