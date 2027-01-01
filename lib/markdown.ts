/** A small reader for the text files in content/en/texts. It knows only what those files use, and stops the build on the rest. */

export type Inline = string | { bold: Inline[] } | { link: string; text: string };

export type Node =
  | { kind: "p"; text: Inline[] }
  | { kind: "h3"; text: Inline[] }
  | { kind: "ul" | "ol"; items: Inline[][] }
  | { kind: "table"; head: string[]; rows: Inline[][][] };

export interface TextFile {
  fields: Record<string, string | string[]>;
  intro: string;
  sections: { heading: string; body: string }[];
}

export function parseInline(text: string): Inline[] {
  const out: Inline[] = [];
  let rest = text;
  while (rest) {
    const match = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/.exec(rest);
    if (!match) {
      out.push(rest);
      break;
    }
    if (match.index > 0) out.push(rest.slice(0, match.index));
    out.push(match[1] !== undefined ? { bold: parseInline(match[1]) } : { text: match[2], link: match[3] });
    rest = rest.slice(match.index + match[0].length);
  }
  return out;
}

const cells = (line: string) => line.replace(/^\||\|$/g, "").split("|").map((cell) => cell.trim());

export function parseMarkdown(source: string): Node[] {
  return source
    .trim()
    .split(/\n\s*\n/)
    .filter(Boolean)
    .map((chunk): Node => {
      const lines = chunk.trim().split("\n");
      if (lines[0].startsWith("### ")) {
        if (lines.length > 1) throw new Error(`Leave an empty line after "${lines[0]}"`);
        return { kind: "h3", text: parseInline(lines[0].slice(4)) };
      }
      if (lines[0].startsWith("#")) throw new Error(`Unknown heading: ${lines[0]}`);
      if (lines[0].startsWith("|")) {
        const [head, rule, ...rows] = lines;
        if (!/^\|[\s|:-]+\|$/.test(rule ?? "")) throw new Error(`Table without a line under its head: ${head}`);
        const names = cells(head);
        return {
          kind: "table",
          head: names,
          rows: rows.map((row) => {
            const values = cells(row);
            if (values.length !== names.length) throw new Error(`Table row with ${values.length} cells, expected ${names.length}: ${row}`);
            return values.map(parseInline);
          }),
        };
      }
      for (const [kind, mark] of [["ul", /^- /], ["ol", /^\d+\. /]] as const) {
        if (!mark.test(lines[0])) continue;
        const broken = lines.find((line) => !mark.test(line));
        if (broken) throw new Error(`Mixed list: ${broken}`);
        return { kind, items: lines.map((line) => parseInline(line.replace(mark, ""))) };
      }
      return { kind: "p", text: parseInline(lines.join(" ")) };
    });
}

/** Splits a file into the fields between the --- lines, the opening text and the parts under each ## heading. */
export function parseTextFile(source: string): TextFile {
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replace(/\r\n/g, "\n"));
  if (!match) throw new Error("The file must start with fields between two --- lines");
  const fields: TextFile["fields"] = {};
  let list: string[] | undefined;
  for (const line of match[1].split("\n")) {
    if (line.startsWith("- ") && list) {
      list.push(line.slice(2).trim());
      continue;
    }
    const field = /^([a-z0-9]+):\s*(.*)$/i.exec(line);
    if (!field) throw new Error(`Unknown line in the fields: ${line}`);
    list = undefined;
    if (field[2]) fields[field[1]] = field[2].trim();
    else fields[field[1]] = list = [];
  }
  const [intro, ...parts] = match[2].split(/^## /m);
  return {
    fields,
    intro: intro.trim(),
    sections: parts.map((part) => {
      const end = part.indexOf("\n");
      return { heading: part.slice(0, end).trim(), body: part.slice(end + 1).trim() };
    }),
  };
}

/** Reads "### Question" followed by one paragraph. */
export function parseQuestions(body: string): { q: string; a: string }[] {
  return body
    .split(/^### /m)
    .filter((part) => part.trim())
    .map((part) => {
      const [q, ...a] = part.trim().split("\n");
      const answer = a.join(" ").trim();
      if (!answer || /[[*|]/.test(answer)) throw new Error(`Answers are one plain paragraph: ${q}`);
      return { q: q.trim(), a: answer };
    });
}
