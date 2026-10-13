import { createFileRoute } from "@tanstack/react-router";
import { performance, predictedVsActual } from "@/lib/sample-data";
import { PageHeader, Panel, Prov, Stat, Meter, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/performance")({
  head: () => ({ meta: [{ title: "Performance analytics — CrowdMind" }, { name: "description", content: "Real campaign results vs simulation predictions." }] }),
  component: Perf,
});

function Perf() {
  const tot = performance.reduce((a, d) => ({ i: a.i + d.impressions, c: a.c + d.clicks, v: a.v + d.conv, s: a.s + d.spend }), { i: 0, c: 0, v: 0, s: 0 });
  const max = Math.max(...performance.map((d) => d.conv));
  return (
    <>
      <SampleNotice />
      <PageHeader title="Live performance" sub="Volta E-Bike Spring Push · last 7 days. Figures in this section would come from connected ad platforms." />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Impressions" value={tot.i.toLocaleString()} kind="actual" />
        <Stat label="Clicks" value={tot.c.toLocaleString()} hint={`CTR ${((tot.c / tot.i) * 100).toFixed(2)}%`} kind="actual" />
        <Stat label="Conversions" value={tot.v.toLocaleString()} kind="actual" />
        <Stat label="Cost per acquisition" value={`£${(tot.s / tot.v).toFixed(2)}`} hint="Target ≤ £4.50" kind="actual" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Daily conversions" right={<Prov kind="actual" />}>
          <div className="flex h-48 items-end gap-3">
            {performance.map((d) => (
              <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t bg-actual/80" style={{ height: `${(d.conv / max) * 160}px` }} />
                <span className="text-xs text-muted-foreground">{d.day}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Predicted intent vs actual CTR">
          <p className="mb-4 text-xs text-muted-foreground">Different measures: ranking agreement is what matters. Here the simulation's top pick performed worst — a prediction miss.</p>
          {predictedVsActual.map((p) => (
            <div key={p.variant} className="mb-4">
              <div className="mb-1 text-sm">{p.variant}</div>
              <div className="flex items-center gap-2 text-xs"><span className="w-20 text-simulated">Predicted</span><Meter value={p.predicted} /><span className="w-10 font-mono">{Math.round(p.predicted * 100)}%</span></div>
              <div className="mt-1 flex items-center gap-2 text-xs"><span className="w-20 text-actual">Actual CTR</span><Meter value={p.actual * 10} kind="actual" /><span className="w-10 font-mono">{(p.actual * 100).toFixed(1)}%</span></div>
            </div>
          ))}
        </Panel>
      </div>
    </>
  );
}
