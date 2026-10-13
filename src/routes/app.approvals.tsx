import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { approvals } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/app/approvals")({
  head: () => ({ meta: [{ title: "Approval queue — CrowdMind" }, { name: "description", content: "Review agent actions before they run." }] }),
  component: Approvals,
});

function Approvals() {
  const [items, setItems] = useState(approvals);
  const resolve = (id: string, ok: boolean) => {
    setItems((x) => x.filter((i) => i.id !== id));
    toast[ok ? "success" : "error"](ok ? "Approved (preview — nothing was executed)." : "Rejected.");
  };
  return (
    <>
      <SampleNotice />
      <PageHeader title="Approval queue" sub="High-impact actions — spend changes, publishing and sensitive claims — wait here for a human." />
      <Panel>
        {items.length === 0 && <p className="py-6 text-center text-sm text-muted-foreground">Queue is clear.</p>}
        <div className="divide-y">
          {items.map((a) => (
            <div key={a.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <div className="text-sm font-medium">{a.action}</div>
                <div className="text-xs text-muted-foreground">{a.campaign} · {a.impact} · {a.requested}</div>
              </div>
              <div className="flex items-center gap-2">
                <Pill tone={a.risk === "High" ? "destructive" : a.risk === "Medium" ? "warning" : "muted"}>{a.risk} risk</Pill>
                <Button size="sm" variant="ghost" onClick={() => resolve(a.id, false)}>Reject</Button>
                <Button size="sm" onClick={() => resolve(a.id, true)}>Approve</Button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </>
  );
}
