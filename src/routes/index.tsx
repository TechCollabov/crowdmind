import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Prov } from "@/components/kit";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CrowdMind — Synthetic audience intelligence for campaigns" },
      { name: "description", content: "Turn marketing briefs into audience research, simulated experiments, governed execution and real performance feedback." },
      { property: "og:title", content: "CrowdMind — Synthetic audience intelligence" },
      { property: "og:description", content: "From brief to simulated experiments to governed campaign execution." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const steps = [
  ["01", "Ingest the brief", "Objectives, constraints and audiences extracted for your review."],
  ["02", "Simulate the audience", "Evidence-grounded personas react to your concepts, with uncertainty shown."],
  ["03", "Execute with guardrails", "Autonomous, approval-required or manual — always inside your limits."],
  ["04", "Learn from reality", "Real results test the simulation and shape the next experiment."],
];

function Index() {
  return (
    <div className="min-h-screen grid-bg">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded bg-primary font-mono text-xs font-bold text-primary-foreground">CM</span>
          <span className="font-display font-semibold">CrowdMind</span>
        </div>
        <div className="flex gap-2"><Button asChild size="sm" variant="ghost"><Link to="/pitch" search={{ slide: 1 }}>Pitch deck</Link></Button><Button asChild size="sm" variant="secondary"><Link to="/app">Open workspace</Link></Button></div>
      </header>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <div className="flex gap-2"><Prov kind="simulated" /><Prov kind="research" /><Prov kind="actual" /></div>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] md:text-7xl">
          Test campaigns on a simulated crowd. <span className="text-primary">Then prove it on the real one.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          CrowdMind turns briefs into audience research, controlled synthetic experiments and governed execution — and never confuses a simulation with a result.
        </p>
        <div className="mt-8 flex gap-3">
          <Button asChild size="lg" className="glow"><Link to="/app">Explore the workspace</Link></Button>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-lg border bg-border px-0 md:grid-cols-4 mb-24">
        {steps.map(([n, t, d]) => (
          <div key={n} className="bg-card p-6">
            <div className="font-mono text-xs text-primary">{n}</div>
            <div className="mt-3 font-display text-lg">{t}</div>
            <p className="mt-2 text-sm text-muted-foreground">{d}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
