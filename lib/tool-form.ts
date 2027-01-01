/** Shared shape of the calculators and generators. The sums run in the browser and nothing is sent. */

export interface ToolField {
  id: string;
  label: string;
  type: "number" | "text" | "url" | "textarea" | "select" | "check";
  /** Starting value. For a checkbox, "yes" or "". */
  start: string;
  hint?: string;
  max?: number;
  options?: { value: string; label: string }[];
  /** Shows the field only while another field has one of these values. */
  only?: { field: string; is: string[] };
}

export type ToolValues = Record<string, string>;

export interface ToolResult {
  error?: string;
  main?: [label: string, value: string];
  rows?: [label: string, value: string][];
  notes?: string[];
  /** Text to copy, such as code. */
  output?: string;
}

export interface ToolSpec {
  id: string;
  fields: ToolField[];
  run: (values: ToolValues) => ToolResult;
}

export const startValues = (spec: ToolSpec): ToolValues => Object.fromEntries(spec.fields.map((field) => [field.id, field.start]));

export const isFieldShown = (field: ToolField, values: ToolValues) => !field.only || field.only.is.includes(values[field.only.field]);
