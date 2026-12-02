export type Metric = {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  /** Where the figure comes from (required: no unverified numbers on the site). */
  source: string;
};

/**
 * VERIFIED FIGURES ONLY. Leave empty until real, sourced numbers are supplied;
 * the Results section then renders the experience layout instead of counters.
 * Example: { label: "Organic traffic growth", value: 240, suffix: "%", source: "GA4, Jan to Jun 2026" }
 */
export const metrics: Metric[] = [];
