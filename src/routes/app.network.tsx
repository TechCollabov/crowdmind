import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { personas } from "@/lib/sample-data";
import { PageHeader, Panel, Prov, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/network")({
  head: () => ({ meta: [{ title: "Society network — CrowdMind" }, { name: "description", content: "Simulated social influence network." }] }),
  component: NetworkPage,
});

function rand(seed: number) {
  let s = seed;
  return () => ((s = (s * 9301 + 49297) % 233280) / 233280);
}

function NetworkPage() {
  const [focus, setFocus] = useState<number | null>(null);
  const { nodes, edges } = useMemo(() => {
    const r = rand(7);
    const centers = personas.map((_, i) => {
      const a = (i / personas.length) * Math.PI * 2;
      return { x: 400 + Math.cos(a) * 220, y: 260 + Math.sin(a) * 170 };
    });
    const nodes = Array.from({ length: 90 }, (_, i) => {
      const g = i % personas.length;
      return { id: i, g, x: centers[g]!.x + (r() - 0.5) * 150, y: centers[g]!.y + (r() - 0.5) * 120, exposed: r() > 0.6 };
    });
    const edges: [number, number][] = [];
    nodes.forEach((n) => {
      for (let k = 0; k < 2; k++) {
        const same = r() > 0.15;
        const cand = nodes.filter((m) => m.id !== n.id && (same ? m.g === n.g : m.g !== n.g));
        edges.push([n.id, cand[Math.floor(r() * cand.length)]!.id]);
      }
    });
    return { nodes, edges };
  }, []);

  return (
    <>
      <SampleNotice />
      <PageHeader title="Society network" sub="A simulated influence graph showing how message exposure might spread between segments. Structure is hypothetical." />
      <Panel title="Exposure propagation — Variant C" right={<Prov kind="simulated" />}>
        <div className="mb-3 flex flex-wrap gap-2">
          {personas.map((p, i) => (
            <button key={p.id} onClick={() => setFocus(focus === i ? null : i)} className={`rounded border px-2 py-1 text-xs ${focus === i ? "border-primary text-primary" : "text-muted-foreground"}`}>{p.segment}</button>
          ))}
        </div>
        <svg viewBox="0 0 800 520" className="w-full rounded-md bg-surface">
          {edges.map(([a, b], i) => {
            const A = nodes[a]!, B = nodes[b]!;
            const dim = focus !== null && A.g !== focus && B.g !== focus;
            return <line key={i} x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="stroke-border" strokeOpacity={dim ? 0.15 : 0.7} />;
          })}
          {nodes.map((n) => {
            const dim = focus !== null && n.g !== focus;
            return <circle key={n.id} cx={n.x} cy={n.y} r={n.exposed ? 5 : 3.5} className={n.exposed ? "fill-simulated" : "fill-muted-foreground"} opacity={dim ? 0.2 : 1} />;
          })}
        </svg>
        <div className="mt-3 flex gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-simulated" /> Exposed agent</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-muted-foreground" /> Not yet exposed</span>
        </div>
      </Panel>
    </>
  );
}
