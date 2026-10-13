import { createFileRoute } from "@tanstack/react-router";
import { audit } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/audit")({
  head: () => ({ meta: [{ title: "Audit log — CrowdMind" }, { name: "description", content: "Every agent, human and system action." }] }),
  component: Audit,
});

function Audit() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Audit log" sub="Complete record of agent decisions, human approvals and system safeguards." />
      <Panel>
        <div className="divide-y font-mono text-xs">
          {audit.map((a, i) => (
            <div key={i} className="grid grid-cols-[60px_90px_1fr_80px] items-center gap-3 py-2.5">
              <span className="text-muted-foreground">{a.t}</span>
              <Pill tone={a.kind === "auto" ? "primary" : a.kind === "system" ? "warning" : "muted"}>{a.actor}</Pill>
              <span className="font-sans text-sm">{a.action}</span>
              <span className="text-muted-foreground">{a.campaign}</span>
            </div>
          ))}
        </div>
      </Panel>
    </>
  );
}
