import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CircleAlert, CircleCheck, Plus, RotateCcw } from "lucide-react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  MAX_SURVEYS,
  MIN_CHECKS,
  STEADY_ERROR,
  SURVEYS_PER_STEP,
  keptAside,
  learningSteps,
} from "@/lib/learning";
import { PageHeader, Panel, Pill, Prov } from "@/components/kit";
import { Button } from "@/components/ui/button";

const last = learningSteps.length - 1;
const one = (n: number) => n.toFixed(1);

const Labels = () => (
  <span className="flex shrink-0 flex-wrap gap-2">
    <Pill>Demo data</Pill>
    <Prov kind="simulated" />
  </span>
);

export function LearningLoop() {
  const [at, setAt] = useState(0);
  const now = learningSteps[at]!;
  const seen = learningSteps.slice(0, at + 1);
  const miss = now.biggestMiss;
  const steady = now.topics.filter((t) => t.steady).length;

  return (
    <>
      <PageHeader
        title="Learning from surveys"
        sub="Each survey shows how far off the simulation was. CrowdMind corrects for it, and says which topics it still gets wrong."
      />
      <div className="mb-4 rounded-md border border-warning/50 bg-warning/10 px-3 py-2 text-sm">
        <span className="font-medium text-warning">Demo data.</span> No AI is connected and no
        survey has been run. The surveys are invented, with habits the demo can learn. The
        correction is really calculated from them, but this shows the idea, not CrowdMind's
        accuracy.
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border bg-card p-4">
        <p className="mr-auto text-sm" role="status">
          <span className="font-mono text-2xl">{now.surveys}</span>{" "}
          <span className="text-muted-foreground">of {MAX_SURVEYS} invented surveys added</span>
        </p>
        <Button disabled={at === last} onClick={() => setAt(at + 1)}>
          <Plus aria-hidden="true" /> Add {SURVEYS_PER_STEP} surveys
        </Button>
        <Button variant="outline" disabled={at === last} onClick={() => setAt(last)}>
          Add all
        </Button>
        <Button variant="ghost" disabled={at === 0} onClick={() => setAt(0)}>
          <RotateCcw aria-hidden="true" /> Start again
        </Button>
      </div>

      <div className="mb-4 grid gap-3 lg:grid-cols-3">
        <Fact
          label="Average error"
          value={`${one(now.after)} points`}
          hint={`${one(now.before)} without learning`}
        />
        <Fact
          label="Picked the better message"
          value={`${Math.round(now.picksAfter)}%`}
          hint={`${Math.round(now.picksBefore)}% without learning. A coin flip gets 50%`}
        />
        <Fact
          label="Topics steady enough to use"
          value={`${steady} of ${now.topics.length}`}
          hint="The rest go to real people first"
        />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-2">
        <Panel title="Average error as surveys are added" right={<Labels />}>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-6 bg-simulated" aria-hidden="true" /> With learning
            </span>
            <span className="flex items-center gap-1.5">
              <span
                className="w-6 border-t-2 border-dashed border-muted-foreground"
                aria-hidden="true"
              />
              Without learning
            </span>
          </div>
          <div className="mt-3 h-64" aria-hidden="true">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={seen} margin={{ top: 8, right: 12, bottom: 4, left: -20 }}>
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="surveys"
                  type="number"
                  domain={[0, MAX_SURVEYS]}
                  ticks={[0, 12, 24, 36, 48, 60]}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  stroke="var(--border)"
                />
                <YAxis
                  domain={[0, 15]}
                  ticks={[0, 5, 10, 15]}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  stroke="var(--border)"
                />
                <Tooltip
                  formatter={(v) => `${one(Number(v))} points`}
                  labelFormatter={(n) => `${n} surveys`}
                  contentStyle={{
                    background: "var(--popover)",
                    border: "1px solid var(--border)",
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                  itemStyle={{ color: "var(--foreground)" }}
                />
                <Line
                  name="Without learning"
                  dataKey="before"
                  stroke="var(--muted-foreground)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={at === 0 ? { r: 4 } : false}
                  isAnimationActive={false}
                />
                <Line
                  name="With learning"
                  dataKey="after"
                  stroke="var(--simulated)"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "var(--simulated)" }}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">
            Surveys added, left to right. Points of error, bottom to top. Lower is better. Learning
            levels off, because some error can't be corrected.
          </p>
          <details className="mt-3 text-sm">
            <summary className="cursor-pointer text-muted-foreground">Show as a table</summary>
            <table className="mt-2 w-full text-left text-xs">
              <thead className="text-muted-foreground">
                <tr>
                  <th className="py-1 font-normal">Surveys</th>
                  <th className="font-normal">With learning</th>
                  <th className="font-normal">Without</th>
                </tr>
              </thead>
              <tbody className="font-mono">
                {seen.map((s) => (
                  <tr key={s.surveys} className="border-t">
                    <td className="py-1">{s.surveys}</td>
                    <td>{one(s.after)}</td>
                    <td>{one(s.before)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        </Panel>

        <Panel title="When to trust it" right={<Labels />}>
          <ul className="divide-y" data-testid="topics">
            {now.topics.map((t) => (
              <li key={t.topic} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                <span>
                  {t.topic}
                  <span className="block text-xs text-muted-foreground">
                    {t.checks} surveys · {one(t.error)} points off on average
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5">
                  {t.steady ? (
                    <CircleCheck className="size-4 text-primary" aria-hidden="true" />
                  ) : (
                    <CircleAlert className="size-4 text-warning" aria-hidden="true" />
                  )}
                  {t.steady ? "Use to narrow drafts" : "Ask real people"}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">
            A topic needs at least {MIN_CHECKS} surveys and an average error of {STEADY_ERROR}{" "}
            points or less. Even then, real people have the final word.
          </p>
        </Panel>
      </div>

      <Panel title="Biggest miss right now" className="mt-4" right={<Labels />}>
        <p className="text-sm">
          {miss.topic}, “{miss.style.toLowerCase()}” message: CrowdMind says{" "}
          <span className="font-mono">{miss.corrected}</span> out of 100 feel positive. The invented
          survey says <span className="font-mono">{miss.survey}</span>.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          The worst miss is always shown, however good the average looks.
        </p>
      </Panel>

      <Panel title="How this is checked" className="mt-4">
        <ul className="list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
          <li>
            Accuracy is measured on {keptAside.length} other invented surveys that the correction
            never sees.
          </li>
          <li>
            It learns two things: how far off each topic is, and how far off each style of message
            is.
          </li>
          <li>It learns from group results only, never from individual people.</li>
          <li>
            With real surveys, the gains could be smaller, or there could be none. Nothing here
            predicts votes.
          </li>
        </ul>
        <Button asChild variant="outline" size="sm" className="mt-4">
          <Link to="/app/performance">See simulated and survey results</Link>
        </Button>
      </Panel>
    </>
  );
}

function Fact({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="mt-2 font-mono text-2xl">{value}</div>
      <div className="mt-1 mb-3 text-xs text-muted-foreground">{hint}</div>
      <Labels />
    </div>
  );
}
