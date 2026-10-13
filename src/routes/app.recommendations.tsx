import { createFileRoute } from "@tanstack/react-router";
import { recommendations } from "@/lib/sample-data";
import { PageHeader, Panel, Prov, Pill, SampleNotice } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/app/recommendations")({
  head: () => ({ meta: [{ title: "Optimisation — CrowdMind" }, { name: "description", content: "Evidence-labelled optimisation recommendations." }] }),
  component: Recs,
});

function Recs() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Optimisation recommendations" sub="Each recommendation shows what it's based on. Only controlled tests on real results support claims about cause and effect." />
      <div className="space-y-3">
        {recommendations.map((r) => (
          <Panel key={r.title}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2"><Prov kind={r.basis as "actual" | "simulated" | "research"} /><Pill>Confidence: {r.confidence}</Pill></div>
                <div className="mt-2 font-medium">{r.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{r.detail}</p>
              </div>
              <Button size="sm" variant="secondary" onClick={() => toast("Sent to approval queue (preview).")}>Send for approval</Button>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
