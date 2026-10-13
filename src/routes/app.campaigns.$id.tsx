import { createFileRoute, notFound } from "@tanstack/react-router";
import { ShieldAlert, FileText } from "lucide-react";
import { campaigns, brief } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export const Route = createFileRoute("/app/campaigns/$id")({
  loader: ({ params }) => {
    const c = campaigns.find((x) => x.id === params.id);
    if (!c) throw notFound();
    return c;
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name ?? "Campaign"} — CrowdMind` }, { name: "description", content: "Campaign brief, assets and history." }] }),
  component: CampaignDetail,
});

const fields: [string, string[] | string][] = [
  ["Objectives", brief.objectives], ["KPIs", brief.kpis], ["Brand guidelines", brief.guidelines],
  ["Compliance restrictions", brief.restrictions], ["Target markets", brief.markets], ["Products", brief.products],
  ["Required formats", brief.formats], ["Budget", brief.budget], ["Schedule", brief.schedule],
];

function CampaignDetail() {
  const c = Route.useLoaderData();
  return (
    <>
      <SampleNotice />
      <PageHeader title={c.name} sub={`${c.brand} · ${c.status} · version ${c.version}`} actions={<Button onClick={() => toast.success("Brief approved (preview only).")}>Approve brief</Button>} />
      <Tabs defaultValue="brief">
        <TabsList><TabsTrigger value="brief">Extracted brief</TabsTrigger><TabsTrigger value="assets">Assets</TabsTrigger><TabsTrigger value="history">Version history</TabsTrigger></TabsList>
        <TabsContent value="brief" className="mt-4 space-y-4">
          <div className="flex gap-3 rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm">
            <ShieldAlert className="size-4 shrink-0 text-destructive" />
            <div><div className="font-medium">Untrusted instruction detected</div><div className="text-muted-foreground">{brief.flagged}</div></div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {fields.map(([k, v]) => (
              <Panel key={k} title={k} right={<button className="text-xs text-primary" onClick={() => toast("Editing arrives with brief ingestion.")}>Edit</button>}>
                {Array.isArray(v) ? <ul className="list-disc space-y-1 pl-4 text-sm">{v.map((x) => <li key={x}>{x}</li>)}</ul> : <p className="font-mono text-sm">{v}</p>}
              </Panel>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="assets" className="mt-4">
          <Panel>
            {["Aurora_Brief_v4.pdf", "Brand_Guidelines_2026.pdf", "Claims_Substantiation.docx"].map((f) => (
              <div key={f} className="flex items-center gap-3 border-b py-2.5 text-sm last:border-0"><FileText className="size-4 text-muted-foreground" />{f}<span className="ml-auto"><Pill>Parsed</Pill></span></div>
            ))}
          </Panel>
        </TabsContent>
        <TabsContent value="history" className="mt-4">
          <Panel>
            {[4, 3, 2, 1].map((v) => (
              <div key={v} className="flex justify-between border-b py-2.5 text-sm last:border-0"><span className="font-mono">v{v}</span><span className="text-muted-foreground">{v === 4 ? "Budget raised to £120k — Maya R." : v === 1 ? "Brief uploaded" : "Constraints edited"}</span></div>
            ))}
          </Panel>
        </TabsContent>
      </Tabs>
    </>
  );
}
