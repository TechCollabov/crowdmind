import { createFileRoute } from "@tanstack/react-router";
import { personas } from "@/lib/sample-data";
import { PageHeader, Panel, Prov, Pill, Meter, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/audience")({
  head: () => ({ meta: [{ title: "Audience explorer — CrowdMind" }, { name: "description", content: "Evidence-grounded personas and segments." }] }),
  component: Audience,
});

function Audience() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Audience & persona explorer" sub="Personas are synthetic composites grounded in cited data. Archetypes are interpretive labels, not predictors." />
      <div className="grid gap-4 md:grid-cols-2">
        {personas.map((p) => (
          <Panel key={p.id} title={p.name} right={<Prov kind="simulated" />}>
            <div className="mb-3 flex flex-wrap gap-2 text-xs"><Pill>{p.segment}</Pill><Pill>Archetype: {p.archetype}</Pill><Pill tone={p.confidence === "Low" ? "warning" : "muted"}>Confidence: {p.confidence}</Pill></div>
            <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>Share of population</span><span className="font-mono">{Math.round(p.share * 100)}%</span></div>
            <Meter value={p.share * 2} kind="research" />
            <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div><div className="mb-1 text-xs text-muted-foreground">Motivations</div>{p.motivations.map((m) => <div key={m}>{m}</div>)}</div>
              <div><div className="mb-1 text-xs text-muted-foreground">Barriers</div>{p.barriers.map((m) => <div key={m}>{m}</div>)}</div>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t pt-3 text-xs text-muted-foreground"><Prov kind="research" /> {p.evidence}</div>
          </Panel>
        ))}
      </div>
    </>
  );
}
