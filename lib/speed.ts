import type { Ui } from "@/content/en/ui";

export type Rating = "good" | "fair" | "poor";
export type Metric = keyof Ui["speed"]["metrics"];

export interface SpeedReport {
  url: string;
  /** 0 to 100. */
  score: number;
  lab: { metric: Metric; value: string; rating: Rating }[];
  /** Empty when Google has too few visits. */
  field: { metric: Metric; value: string; rating: Rating }[];
}

/** Limits that Google publishes: good up to the first number, poor above the second. Blocking time uses the Lighthouse limits for phones. */
const limits: Record<Metric, [good: number, poor: number]> = { lcp: [2500, 4000], inp: [200, 500], cls: [0.1, 0.25], tbt: [200, 600] };

const rate = (metric: Metric, value: number): Rating => (value <= limits[metric][0] ? "good" : value <= limits[metric][1] ? "fair" : "poor");

const show = (metric: Metric, value: number) =>
  metric === "cls" ? value.toFixed(2) : value >= 1000 ? `${(value / 1000).toFixed(1)} s` : `${Math.round(value)} ms`;

const entry = (metric: Metric, value: unknown) => (typeof value === "number" && Number.isFinite(value) ? [{ metric, value: show(metric, value), rating: rate(metric, value) }] : []);

interface PageSpeedAnswer {
  lighthouseResult?: {
    finalDisplayedUrl?: string;
    runtimeError?: { code: string };
    categories?: { performance?: { score?: number | null } };
    audits?: Record<string, { numericValue?: number }>;
  };
  loadingExperience?: { origin_fallback?: boolean; metrics?: Record<string, { percentile?: number }> };
}

/** Undefined when the answer has no usable test in it. */
export function readSpeed(answer: PageSpeedAnswer, url: string): SpeedReport | undefined {
  const test = answer.lighthouseResult;
  const score = test?.categories?.performance?.score;
  if (!test || typeof score !== "number" || (test.runtimeError && test.runtimeError.code !== "NO_ERROR")) return undefined;
  const real = answer.loadingExperience?.origin_fallback ? undefined : answer.loadingExperience?.metrics;
  const shift = real?.CUMULATIVE_LAYOUT_SHIFT_SCORE?.percentile;
  return {
    url: test.finalDisplayedUrl ?? url,
    score: Math.round(score * 100),
    lab: [
      ...entry("lcp", test.audits?.["largest-contentful-paint"]?.numericValue),
      ...entry("tbt", test.audits?.["total-blocking-time"]?.numericValue),
      ...entry("cls", test.audits?.["cumulative-layout-shift"]?.numericValue),
    ],
    field: [
      ...entry("lcp", real?.LARGEST_CONTENTFUL_PAINT_MS?.percentile),
      ...entry("inp", real?.INTERACTION_TO_NEXT_PAINT?.percentile),
      // Google sends this one multiplied by 100.
      ...entry("cls", shift === undefined ? undefined : shift / 100),
    ],
  };
}
