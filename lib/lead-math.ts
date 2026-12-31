/** Sums for the lead generation calculator. No benchmarks: every number comes from the visitor. */
export const leadFields = ["adSpend", "fee", "leads", "closeRate", "profit"] as const;

export type LeadField = (typeof leadFields)[number];
export type LeadInput = Record<LeadField, number>;

export interface LeadResult {
  totalCost: number;
  customers: number;
  /** Null when there is nothing to divide by. */
  costPerLead: number | null;
  costPerCustomer: number | null;
  /** The most one lead may cost before it loses money. */
  breakEvenPerLead: number;
  /** What is left after marketing. Negative means a loss. */
  left: number;
  /** What came back for each 1 spent. */
  returned: number | null;
}

/** Undefined when a number is missing, negative or a share above 100. */
export function leadMath(input: LeadInput): LeadResult | undefined {
  if (leadFields.some((field) => !Number.isFinite(input[field]) || input[field] < 0) || input.closeRate > 100) return undefined;
  const totalCost = input.adSpend + input.fee;
  const share = input.closeRate / 100;
  const customers = input.leads * share;
  const earned = customers * input.profit;
  return {
    totalCost,
    customers,
    costPerLead: input.leads > 0 ? totalCost / input.leads : null,
    costPerCustomer: customers > 0 ? totalCost / customers : null,
    breakEvenPerLead: share * input.profit,
    left: earned - totalCost,
    returned: totalCost > 0 ? earned / totalCost : null,
  };
}
