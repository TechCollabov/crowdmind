import { createFileRoute } from "@tanstack/react-router";
import { channels } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/app/channels")({
  head: () => ({ meta: [{ title: "Connected channels — CrowdMind" }, { name: "description", content: "Social, ads, analytics and CRM connections." }] }),
  component: Channels,
});

function Channels() {
  return (
    <>
      <SampleNotice />
      <PageHeader title="Connected channels & accounts" sub="Each platform has its own adapter using its official API. None are connected yet — each will be checked against current API access rules before it is built." />
      <div className="grid gap-4 md:grid-cols-2">
        {channels.map((c) => (
          <Panel key={c.name} title={c.name} right={<Pill tone="warning">{c.support}</Pill>}>
            <div className="text-xs text-muted-foreground">{c.provider}</div>
            <div className="mt-3 text-xs text-muted-foreground">Permissions requested</div>
            <div className="mt-1 flex flex-wrap gap-1">{c.scopes.map((s) => <code key={s} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px]">{s}</code>)}</div>
            <div className="mt-4 flex items-center justify-between">
              <span className="text-sm">{c.status}</span>
              <Button size="sm" variant="secondary" onClick={() => toast("This integration isn't built yet.")}>Connect</Button>
            </div>
          </Panel>
        ))}
      </div>
    </>
  );
}
