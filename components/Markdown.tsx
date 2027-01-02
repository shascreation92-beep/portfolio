import { Fragment, type ReactNode } from "react";
import { parseMarkdown, type Inline } from "@/lib/markdown";
import { isVisiblePath } from "@/lib/visible";
import { Table } from "./Table";

/** A link to a page that is not on the live site yet becomes plain text. */
function inline(parts: Inline[]): ReactNode {
  return parts.map((part, index) => {
    if (typeof part === "string") return <Fragment key={index}>{part}</Fragment>;
    if ("bold" in part) return <strong key={index}>{inline(part.bold)}</strong>;
    return isVisiblePath(part.link) ? (
      <a key={index} href={part.link}>
        {part.text}
      </a>
    ) : (
      <Fragment key={index}>{part.text}</Fragment>
    );
  });
}

export function Markdown({ source }: { source: string }) {
  return parseMarkdown(source).map((node, index) => {
    switch (node.kind) {
      case "p":
        return <p key={index}>{inline(node.text)}</p>;
      case "h3":
        return <h3 key={index}>{inline(node.text)}</h3>;
      case "ul":
      case "ol": {
        const List = node.kind;
        return (
          <List key={index}>
            {node.items.map((item, position) => (
              <li key={position}>{inline(item)}</li>
            ))}
          </List>
        );
      }
      case "table":
        return <Table key={index} head={node.head} rows={node.rows.map((row) => row.map(inline))} />;
    }
  });
}
