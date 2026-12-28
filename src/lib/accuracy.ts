import type { SurveyCheck } from "./sample-data";

/** Survey results for fewer people than this are never shown or counted. */
export const MIN_GROUP = 100;
/** The demo's stated range either side of a simulated result. A survey result outside it is a miss. */
export const SIMULATED_RANGE = 10;

export type Check = SurveyCheck & {
  /** Simulated minus survey: positive means the simulation was too high. */
  gap: number;
  miss: boolean;
  /** Rough 95% sampling margin for the survey result, in points. */
  margin: number;
};
export type ErrorSummary = {
  label: string;
  averageError: number;
  misses: number;
  tooHigh: number;
  tooLow: number;
  count: number;
};

export function compareResults(rows: SurveyCheck[]): { checks: Check[]; hidden: SurveyCheck[] } {
  const checks = rows
    .filter((r) => r.people >= MIN_GROUP)
    .map((r) => {
      const gap = r.simulated - r.survey;
      const share = r.survey / 100;
      return {
        ...r,
        gap,
        miss: Math.abs(gap) > SIMULATED_RANGE,
        margin: Math.round(196 * Math.sqrt((share * (1 - share)) / r.people)),
      };
    });
  return { checks, hidden: rows.filter((r) => r.people < MIN_GROUP) };
}

/** Averages the size of each gap, so results that are too high and too low never cancel out. */
export function summarise(label: string, checks: Check[]): ErrorSummary {
  const total = checks.reduce((sum, c) => sum + Math.abs(c.gap), 0);
  return {
    label,
    averageError: checks.length ? total / checks.length : 0,
    misses: checks.filter((c) => c.miss).length,
    tooHigh: checks.filter((c) => c.gap > 0).length,
    tooLow: checks.filter((c) => c.gap < 0).length,
    count: checks.length,
  };
}

export function errorBy(key: "topic" | "group", checks: Check[]): ErrorSummary[] {
  return [...new Set(checks.map((c) => c[key]))]
    .map((label) =>
      summarise(
        label,
        checks.filter((c) => c[key] === label),
      ),
    )
    .sort((a, b) => b.averageError - a.averageError);
}
