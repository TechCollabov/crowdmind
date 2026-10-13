import { createFileRoute } from "@tanstack/react-router";
import { timeline } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";

export const Route = createFileRoute("/app/execution")({
  head: () => ({ meta: [{ title: "Execution timeline — CrowdMind" }, { name: "description", content: "Scheduled and completed campaign actions." }] }),
  component: Execution,
});

function Execution() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Execution timeline" sub="Aurora Oat Milk · Approval-required mode. Every publish and spend action carries an idempotency key and can be retried safely." />
      <Panel>
        <ol className="relative ml-3 border-l">
          {timeline.map((t, i) => (
            <li key={i} className="mb-6 ml-6 last:mb-0">
              <span className={`absolute -left-1.5 mt-1.5 size-3 rounded-full border-2 border-background ${t.state === "done" ? "bg-primary" : t.state === "pending" ? "bg-warning" : "bg-muted-foreground"}`} />
              <div className="font-mono text-xs text-muted-foreground">{t.date}</div>
              <div className="flex items-center gap-3 text-sm">{t.item}<Pill tone={t.state === "done" ? "primary" : t.state === "pending" ? "warning" : "muted"}>{t.state}</Pill></div>
            </li>
          ))}
        </ol>
      </Panel>
    </>
  );
}
