import { createFileRoute } from "@tanstack/react-router";
import { variants, segmentResults } from "@/lib/sample-data";
import { PageHeader, Panel, Prov, Meter, Stat, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/simulations")({
  head: () => ({ meta: [{ title: "Simulation results — CrowdMind" }, { name: "description", content: "Baseline vs post-exposure synthetic experiment results." }] }),
  component: Sims,
});

const steps = ["Baseline", "Generate variants", "Controlled exposure", "Compare reactions", "Explain", "Assess risk", "Recommend"];

function Sims() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Simulation experiments" sub="Run #14 · Aurora Oat Milk · 2,000 synthetic agents across 5 segments. Scores are stated reactions from a model, not measured engagement." />
      <div className="mb-6 flex flex-wrap gap-1">
        {steps.map((s, i) => <div key={s} className="flex items-center gap-2 rounded border bg-card px-2.5 py-1.5 text-xs"><span className="font-mono text-primary">{i + 1}</span>{s}</div>)}
      </div>
      <div className="mb-6 grid gap-3 sm:grid-cols-3">
        <Stat label="Baseline awareness" value="18%" hint="Synthetic panel, pre-exposure" kind="simulated" />
        <Stat label="Reference: measured awareness" value="21%" hint="Client survey n=1,204" kind="research" />
        <Stat label="Validation status" value="Unvalidated" hint="No real outcomes to compare yet" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {variants.map((v) => (
          <Panel key={v.id} title={`Variant ${v.id} — ${v.title}`} right={<Prov kind="simulated" />}>
            {[["Comprehension", v.comprehension], ["Positive sentiment", v.sentiment], ["Stated intent", v.intent]].map(([k, val]) => (
              <div key={k as string} className="mb-3">
                <div className="mb-1 flex justify-between text-xs"><span className="text-muted-foreground">{k}</span><span className="font-mono">{Math.round((val as number) * 100)} ± 6</span></div>
                <Meter value={val as number} />
              </div>
            ))}
            <div className="mt-2 text-xs text-muted-foreground">Risk: {v.risk}</div>
          </Panel>
        ))}
      </div>
      <Panel title="Stated intent by segment" right={<Prov kind="simulated" />} className="mt-4">
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground"><tr><th className="pb-2">Segment</th><th>A</th><th>B</th><th>C</th></tr></thead>
          <tbody className="divide-y font-mono">
            {segmentResults.map((s) => {
              const best = Math.max(s.A, s.B, s.C);
              return (
                <tr key={s.segment}>
                  <td className="py-2 font-sans">{s.segment}</td>
                  {(["A", "B", "C"] as const).map((k) => <td key={k} className={s[k] === best ? "text-simulated" : ""}>{Math.round(s[k] * 100)}%</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mt-4 text-xs text-muted-foreground">Recommendation: take A and C to a real-world split test. Limitations: the 45+ segment has thin evidence (low confidence), and B's footprint claim needs substantiation before any testing.</p>
      </Panel>
    </>
  );
}
