import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader, Panel, SampleNotice } from "@/components/kit";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [{ title: "Settings & policies — CrowdMind" }, { name: "description", content: "Operating mode, spending limits and governance." }] }),
  component: SettingsPage,
});

const modes = [
  { id: "autonomous", label: "Autonomous", desc: "Executes permitted actions within your policies." },
  { id: "approval", label: "Approval required", desc: "Prepares actions and waits for sign-off on designated operations." },
  { id: "manual", label: "Manual", desc: "Analysis and assets only. Nothing is executed." },
];

function SettingsPage() {
  const [mode, setMode] = useState("approval");
  return (
    <>
      <SampleNotice />
      <PageHeader title="Campaign settings & policies" sub="Aurora Oat Milk — UK Launch. The agent can never act outside these limits." />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Operating mode" className="lg:col-span-2">
          <div className="grid gap-3 md:grid-cols-3">
            {modes.map((m) => (
              <button key={m.id} onClick={() => setMode(m.id)} className={`rounded-md border p-3 text-left ${mode === m.id ? "border-primary glow" : ""}`}>
                <div className="text-sm font-medium">{m.label}</div>
                <div className="mt-1 text-xs text-muted-foreground">{m.desc}</div>
              </button>
            ))}
          </div>
        </Panel>
        <Panel title="Spend limits">
          <div className="space-y-3">
            <div><Label>Hard campaign cap (£)</Label><Input defaultValue="120000" className="mt-1 font-mono" /></div>
            <div><Label>Daily cap (£)</Label><Input defaultValue="2500" className="mt-1 font-mono" /></div>
            <div><Label>Max budget change per action (%)</Label><Input defaultValue="20" className="mt-1 font-mono" /></div>
          </div>
        </Panel>
        <Panel title="Publishing & approvals">
          <div className="space-y-3">
            <div><Label>Approved publishing window</Label><Input defaultValue="Mon–Fri 07:00–21:00 Europe/London" className="mt-1" /></div>
            {["Require approval for any public post", "Require approval for sensitive claims", "Require approval for spend increases", "Block targeting under-18s"].map((r) => (
              <div key={r} className="flex items-center justify-between text-sm"><span>{r}</span><Switch defaultChecked /></div>
            ))}
          </div>
        </Panel>
        <Panel title="Data use" className="lg:col-span-2">
          <div className="flex items-center justify-between text-sm"><span>Allow this workspace's data to improve shared models</span><Switch /></div>
          <p className="mt-2 text-xs text-muted-foreground">Off by default. Your data stays in your workspace unless you explicitly opt in.</p>
        </Panel>
      </div>
    </>
  );
}
