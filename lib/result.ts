/** A client result in the "result" list of an industry file. It counts as real only when every line is filled in. */
export const resultFields = {
  client: "Client",
  problem: "What was wrong",
  work: "What we did",
  before: "Before",
  after: "After",
  period: "Dates",
} as const;

export type Result = Record<keyof typeof resultFields, string>;

const names = Object.keys(resultFields) as (keyof Result)[];

/** Returns undefined while the list is still empty. A list that is half filled in, or made up, stops the build. */
export function parseResult(lines: string[], pageText: string): Result | undefined {
  const values: Record<string, string> = {};
  for (const line of lines) {
    const match = /^([a-z]+):\s*(.*)$/.exec(line);
    if (!match || ![...names, "permission"].includes(match[1])) throw new Error(`Unknown line in the result: ${line}`);
    values[match[1]] = match[2].trim();
  }
  if (Object.values(values).every((value) => !value)) return undefined;
  const missing = names.filter((name) => !values[name]);
  if (missing.length > 0) throw new Error(`The result still needs: ${missing.join(", ")}`);
  const fake = names.find((name) => /[[\]]|\b(sample|demo|example|placeholder|lorem|xx+)\b|\b0{2,}\b/i.test(values[name]));
  if (fake) throw new Error(`"${fake}" in the result looks like a placeholder. Only real results may go live`);
  if (values.permission !== "yes") throw new Error('Write "permission: yes" in the result once the client has agreed in writing');
  const old = /[^.\n]*\bno\b[^.\n]*\bshow\b[^.\n]*\./i.exec(pageText);
  if (old) throw new Error(`The page has a result now, so change this sentence: ${old[0].trim()}`);
  return Object.fromEntries(names.map((name) => [name, values[name]])) as Result;
}
