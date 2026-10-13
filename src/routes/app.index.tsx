import { createFileRoute, Link } from "@tanstack/react-router";
import { campaigns, approvals, audit } from "@/lib/sample-data";
import { PageHeader, Panel, Stat, Pill, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [{ title: "Dashboard — CrowdMind" }, { name: "description", content: "Campaign overview, approvals and agent activity." }] }),
  component: Dashboard,
});

const tone = (s: string): "primary" | "warning" | "muted" => (s === "Live" ? "primary" : s === "Awaiting approval" ? "warning" : "muted");

function Dashboard() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Campaign dashboard" sub="Every campaign, its operating mode and what the agent is doing." />
      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Active campaigns" value="4" />
        <Stat label="Spend this month" value="£31,420" hint="Hard cap £80,000" kind="actual" />
        <Stat label="Pending approvals" value={String(approvals.length)} />
        <Stat label="Simulation runs" value="14" hint="Not validated against outcomes yet" kind="simulated" />
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel title="Campaigns" className="lg:col-span-2">
          <div className="divide-y">
            {campaigns.map((c) => (
              <Link key={c.id} to="/app/campaigns/$id" params={{ id: c.id }} className="flex items-center justify-between gap-4 py-3 hover:opacity-80">
                <div>
                  <div className="text-sm font-medium">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.brand} · v{c.version} · {c.channels.join(", ")}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Pill>{c.mode === "approval" ? "Approval required" : c.mode === "autonomous" ? "Autonomous" : "Manual"}</Pill>
                  <Pill tone={tone(c.status)}>{c.status}</Pill>
                </div>
              </Link>
            ))}
          </div>
        </Panel>
        <Panel title="Recent agent activity">
          <ul className="space-y-3">
            {audit.slice(0, 4).map((a, i) => (
              <li key={i} className="text-xs">
                <span className="font-mono text-muted-foreground">{a.t}</span> <span className="text-primary">{a.actor}</span>
                <div className="mt-0.5 text-foreground/90">{a.action}</div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
