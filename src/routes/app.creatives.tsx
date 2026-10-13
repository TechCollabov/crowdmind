import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { variants } from "@/lib/sample-data";
import { PageHeader, Panel, Prov, Pill, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/creatives")({
  head: () => ({ meta: [{ title: "Creative comparison — CrowdMind" }, { name: "description", content: "Compare creative variants and reasoning." }] }),
  component: Creatives,
});

const reasoning: Record<string, string> = {
  A: "Targets the barista-at-home barrier (foam quality) directly. Strong with urban professionals; weak with 45+ who distrust 'alternatives'.",
  B: "Sustainability framing resonates with 18–24. Quantified CO₂ claim is a compliance risk until substantiated.",
  C: "Social proof via children addresses the family taste barrier. Requires testimonial disclosure under the CAP Code.",
};

function Creatives() {
  const [sel, setSel] = useState<string[]>(["A", "C"]);
  const toggle = (id: string) => setSel((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  return (
    <>
      <SampleNotice />
      <PageHeader title="Creative comparison" sub="Pick variants to compare side by side and see why each was proposed." />
      <div className="mb-4 flex gap-2">
        {variants.map((v) => <button key={v.id} onClick={() => toggle(v.id)} className={`rounded border px-3 py-1.5 text-sm ${sel.includes(v.id) ? "border-primary text-primary glow" : "text-muted-foreground"}`}>Variant {v.id}</button>)}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {variants.filter((v) => sel.includes(v.id)).map((v) => (
          <Panel key={v.id} title={`${v.id} · ${v.channel}`}>
            <div className="mb-4 grid aspect-[4/5] place-items-center rounded-md border bg-surface p-6 text-center">
              <div>
                <div className="font-display text-xl">{v.hook}</div>
                <div className="mt-4 inline-block rounded bg-primary px-3 py-1 text-xs text-primary-foreground">{v.cta}</div>
              </div>
            </div>
            <div className="mb-2 text-xs text-muted-foreground">Reasoning</div>
            <p className="text-sm">{reasoning[v.id]}</p>
            <div className="mt-3 flex items-center justify-between"><Pill tone={v.risk.startsWith("Low") ? "primary" : "warning"}>{v.risk.split(" —")[0]} risk</Pill><Prov kind="simulated" /></div>
          </Panel>
        ))}
      </div>
    </>
  );
}
