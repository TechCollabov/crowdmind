import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CircleAlert } from "lucide-react";
import {
  MIN_GROUP,
  SIMULATED_RANGE,
  compareResults,
  errorBy,
  summarise,
  type Check,
  type ErrorSummary,
} from "@/lib/accuracy";
import { accuracyResearch, surveyChecks } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, Prov } from "@/components/kit";
import { Button } from "@/components/ui/button";

const { checks, hidden } = compareResults(surveyChecks);
const overall = summarise("All results", checks);
const orders = [
  { key: "gap", label: "Biggest gap" },
  { key: "topic", label: "Topic" },
  { key: "group", label: "Group" },
] as const;
type Order = (typeof orders)[number]["key"];

const gapText = (c: Check) =>
  c.gap === 0 ? "Exact match" : `${Math.abs(c.gap)} too ${c.gap > 0 ? "high" : "low"}`;

export function PredictionVsReality() {
  const [order, setOrder] = useState<Order>("gap");
  const sorted = [...checks].sort((a, b) =>
    order === "gap"
      ? Math.abs(b.gap) - Math.abs(a.gap)
      : a[order].localeCompare(b[order]) || Math.abs(b.gap) - Math.abs(a.gap),
  );
  return (
    <>
      <PageHeader
        title="Prediction vs reality"
        sub="How close does the simulation get to what real people say? This page always shows the misses."
        actions={
          <Button asChild variant="outline">
            <Link to="/app/learning">See how it learns from misses</Link>
          </Button>
        }
      />
      <div className="mb-4 rounded-md border border-warning/50 bg-warning/10 px-3 py-2 text-sm">
        <span className="font-medium text-warning">Demo data.</span> No survey has been run. The
        simulated and survey numbers here are both invented, to show how the check will work.
      </div>

      <div className="mb-4 grid gap-3 lg:grid-cols-3">
        <Fact
          label="Average error"
          value={`${overall.averageError.toFixed(1)} points`}
          hint="Average size of the gap, high or low"
        />
        <Fact
          label="Misses"
          value={`${overall.misses} of ${overall.count}`}
          hint={`Survey result more than ${SIMULATED_RANGE} points away`}
        />
        <Fact
          label="Direction"
          value={`${overall.tooHigh} too high`}
          hint={`${overall.tooLow} too low. This demo is too optimistic`}
        />
      </div>

      <Panel
        title="Simulated and survey results"
        right={
          <span className="flex gap-2">
            <Pill>Demo data</Pill>
            <Prov kind="simulated" />
          </span>
        }
      >
        <p className="text-sm text-muted-foreground">
          Share of each group who feel positive about a proposal after reading a message about it,
          out of 100.
        </p>
        <div className="my-3 flex flex-wrap items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by</span>
          <div role="group" aria-label="Sort by" className="flex gap-1">
            {orders.map((o) => (
              <Button
                key={o.key}
                size="sm"
                variant={order === o.key ? "default" : "outline"}
                aria-pressed={order === o.key}
                onClick={() => setOrder(o.key)}
              >
                {o.label}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="size-3 rounded-full border-2 border-simulated" aria-hidden="true" />
            Simulated
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-6 rounded-full bg-simulated/25" aria-hidden="true" />
            Simulated range, ±{SIMULATED_RANGE}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rotate-45 bg-foreground" aria-hidden="true" />
            Survey (invented)
          </span>
          <span className="flex items-center gap-1.5">
            <CircleAlert className="size-3.5 text-destructive" aria-hidden="true" />
            Miss
          </span>
        </div>

        <div className="mt-4 hidden grid-cols-[11rem_1fr_13rem] gap-4 text-xs text-muted-foreground lg:grid">
          <span />
          <Scale />
          <span />
        </div>
        <ul className="divide-y" data-testid="checks">
          {sorted.map((c) => (
            <Row key={`${c.topic}-${c.group}`} check={c} />
          ))}
        </ul>
        {hidden.length > 0 && (
          <p className="mt-3 border-t pt-3 text-xs text-muted-foreground">
            Not shown: {hidden.map((h) => `${h.topic}, ${h.group.toLowerCase()}`).join("; ")}. Fewer
            than {MIN_GROUP} people answered, so the result is hidden and left out of every average.
          </p>
        )}
      </Panel>

      <div className="mt-4 grid items-start gap-4 lg:grid-cols-2">
        <ErrorPanel title="Average error by topic" rows={errorBy("topic", checks)} />
        <ErrorPanel title="Average error by group" rows={errorBy("group", checks)} />
      </div>

      <Panel title="Why we check" className="mt-4" right={<Prov kind="research" />}>
        <p className="text-sm">{accuracyResearch.text}</p>
        <p className="mt-2 text-sm">
          <a
            href={accuracyResearch.url}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline underline-offset-4"
          >
            {accuracyResearch.source}
          </a>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          That study tested a different system, not CrowdMind. It shows why simulated results should
          narrow down ideas, and real people should have the final word. Nothing here predicts
          votes.
        </p>
      </Panel>
    </>
  );
}

function Fact({ label, value, hint }: { label: string; value: string; hint: string }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="flex flex-wrap justify-end gap-2">
          <Pill>Demo data</Pill>
          <Prov kind="simulated" />
        </span>
      </div>
      <div className="mt-2 font-mono text-2xl">{value}</div>
      <div className="mt-1 text-xs text-muted-foreground">{hint}</div>
    </div>
  );
}

function Scale() {
  return (
    <span className="relative block h-4 font-mono" aria-hidden="true">
      {[0, 25, 50, 75, 100].map((n) => (
        <span key={n} className="absolute -translate-x-1/2" style={{ left: `${n}%` }}>
          {n}
        </span>
      ))}
    </span>
  );
}

function Row({ check: c }: { check: Check }) {
  const low = Math.max(0, c.simulated - SIMULATED_RANGE);
  const high = Math.min(100, c.simulated + SIMULATED_RANGE);
  return (
    <li className="grid gap-x-4 gap-y-1.5 py-2.5 lg:grid-cols-[11rem_1fr_13rem] lg:items-center">
      <div className="flex items-baseline justify-between gap-2 text-sm lg:block">
        <span>{c.topic}</span>
        <span className="text-xs text-muted-foreground lg:block">
          {c.group} · {c.people} people
        </span>
      </div>
      <div className="relative h-6" aria-hidden="true">
        <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
        {[0, 25, 50, 75, 100].map((n) => (
          <div key={n} className="absolute inset-y-1 w-px bg-border" style={{ left: `${n}%` }} />
        ))}
        <div
          className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full bg-simulated/25"
          style={{ left: `${low}%`, width: `${high - low}%` }}
        />
        <div
          className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-simulated bg-card"
          style={{ left: `${c.simulated}%` }}
        />
        <div
          className="absolute top-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-foreground ring-2 ring-card"
          style={{ left: `${c.survey}%` }}
        />
      </div>
      <div className="flex items-baseline justify-between gap-2 text-sm lg:block">
        <span className="flex items-center gap-1.5">
          {c.miss && (
            <CircleAlert
              className="size-4 shrink-0 self-center text-destructive"
              aria-hidden="true"
            />
          )}
          <span className={c.miss ? "font-medium" : "text-muted-foreground"}>
            {c.miss && "Miss: "}
            {gapText(c)}
          </span>
        </span>
        <span className="text-xs text-muted-foreground lg:block">
          Simulated {c.simulated} · Survey {c.survey} ±{c.margin}
        </span>
      </div>
    </li>
  );
}

function ErrorPanel({ title, rows }: { title: string; rows: ErrorSummary[] }) {
  // One fixed scale, so the two panels can be compared.
  const scale = 20;
  return (
    <Panel
      title={title}
      right={
        <span className="flex gap-2">
          <Pill>Demo data</Pill>
          <Prov kind="simulated" />
        </span>
      }
    >
      <ul className="space-y-4">
        {rows.map((r) => (
          <li key={r.label}>
            <div className="flex items-baseline justify-between gap-2 text-sm">
              <span>{r.label}</span>
              <span className="font-mono">{r.averageError.toFixed(1)} points</span>
            </div>
            <div className="mt-1.5 h-2 rounded-full bg-muted" aria-hidden="true">
              <div
                className="h-full rounded-full bg-muted-foreground"
                style={{ width: `${Math.min(100, (r.averageError / scale) * 100)}%` }}
              />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {r.misses} {r.misses === 1 ? "miss" : "misses"} in {r.count} results
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-xs text-muted-foreground">
        Bars run from 0 to {scale} points. Shorter is better.
      </p>
    </Panel>
  );
}
