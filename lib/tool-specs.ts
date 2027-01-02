import { calculators } from "./calculators.ts";
import { generators } from "./generators.ts";
import type { ToolSpec } from "./tool-form.ts";

const specs = new Map<string, ToolSpec>([...calculators, ...generators].map((spec) => [spec.id, spec]));

export function toolSpec(id: string): ToolSpec {
  const spec = specs.get(id);
  if (!spec) throw new Error(`No tool called ${id}`);
  return spec;
}
