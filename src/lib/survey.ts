import { MIN_GROUP } from "./accuracy";
import { demoCrowdEngine, rng, type CrowdRun, type Verdict } from "./crowd-engine";
import { surveyShares } from "./sample-data";

// Invents opt-in survey answers for a message, so the demo can show the check with real people.
// The answers loosely follow the simulation, with real disagreement mixed in, so it can miss.

export type SurveyGroup =
  | { area: string; people: number; hidden: true }
  | { area: string; people: number; hidden: false; net: number; margin: number };
export type SurveyReport = {
  people: number;
  /** More positive minus less positive, per 100 people. */
  net: number;
  margin: number;
  verdict: Verdict;
  groups: SurveyGroup[];
  simulated: { shift: number; verdict: Verdict };
  agrees: boolean;
};

/** Rough 95% margin for a net score, assuming six in ten people moved one way or the other. */
const marginFor = (people: number) => Math.round(196 * Math.sqrt(0.6 / people));

function report(run: CrowdRun, people: number): SurveyReport {
  const next = rng(`survey-${run.message.toLowerCase()}`);
  const lean = (next() * 2 - 1) * 14;
  const all = surveyShares.map(({ area, share }) => {
    const shift = run.groups.area.find((g) => g.label === area)?.shift ?? 0;
    return {
      area,
      people: Math.round(people * share),
      net: Math.round(shift * 0.6 + lean + (next() * 2 - 1) * 8),
    };
  });
  const net = Math.round(all.reduce((sum, g) => sum + g.net * g.people, 0) / people);
  const margin = marginFor(people);
  const verdict: Verdict =
    net > margin ? "towards-for" : net < -margin ? "towards-against" : "unclear";
  return {
    people,
    net,
    margin,
    verdict,
    groups: all.map((g) =>
      g.people < MIN_GROUP
        ? { area: g.area, people: g.people, hidden: true }
        : { ...g, hidden: false, margin: marginFor(g.people) },
    ),
    simulated: { shift: run.overall.shift, verdict: run.verdict },
    agrees: verdict === run.verdict,
  };
}

export async function demoSurvey(
  message: string,
  people: number,
): Promise<{ ok: true; report: SurveyReport } | { ok: false; reasons: string[] }> {
  const result = await demoCrowdEngine.run(message);
  return result.ok ? { ok: true, report: report(result.run, people) } : result;
}
