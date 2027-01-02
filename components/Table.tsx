import type { ReactNode } from "react";

/** On a phone each row becomes a small card, with the head of the column in front of the value. */
export function Table({ head, rows }: { head: string[]; rows: ReactNode[][] }) {
  return (
    <table className="stack">
      <thead>
        <tr>
          {head.map((cell) =>
            cell ? (
              <th key={cell} scope="col">
                {cell}
              </th>
            ) : (
              <td key="corner" />
            ),
          )}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, index) => (
          <tr key={index}>
            {row.map((cell, column) => (
              <td key={head[column]} data-label={head[column]}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
