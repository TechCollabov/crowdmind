import { createFileRoute, Link } from "@tanstack/react-router";
import { Upload } from "lucide-react";
import { campaigns } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/app/campaigns/")({
  head: () => ({ meta: [{ title: "Campaigns & briefs — CrowdMind" }, { name: "description", content: "Create campaigns and upload briefs." }] }),
  component: Campaigns,
});

function Campaigns() {
  return (
    <>
      <SampleNotice />
      <PageHeader
        title="Campaigns & briefs"
        sub="Upload a PDF or DOCX brief. CrowdMind extracts objectives, constraints and audiences for you to review before anything proceeds."
        actions={<Button onClick={() => toast("Brief upload arrives in the next milestone.")}><Upload className="size-4" /> Upload brief</Button>}
      />
      <Panel>
        <table className="w-full text-sm">
          <thead className="text-left text-xs text-muted-foreground">
            <tr><th className="pb-2">Campaign</th><th>Status</th><th>Budget</th><th>Schedule</th><th>Version</th></tr>
          </thead>
          <tbody className="divide-y">
            {campaigns.map((c) => (
              <tr key={c.id}>
                <td className="py-3"><Link to="/app/campaigns/$id" params={{ id: c.id }} className="font-medium hover:text-primary">{c.name}</Link><div className="text-xs text-muted-foreground">{c.brand}</div></td>
                <td><Pill>{c.status}</Pill></td>
                <td className="font-mono">£{c.budget.toLocaleString()}</td>
                <td className="text-xs text-muted-foreground">{c.start} → {c.end}</td>
                <td className="font-mono">v{c.version}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
