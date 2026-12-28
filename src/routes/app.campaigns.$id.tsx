import { createFileRoute, notFound } from "@tanstack/react-router";
import { FileText } from "lucide-react";
import { briefs, campaigns } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, SampleNotice } from "@/components/kit";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export const Route = createFileRoute("/app/campaigns/$id")({
  loader: ({ params }) => {
    const campaign = campaigns.find((c) => c.id === params.id);
    const brief = briefs[params.id];
    if (!campaign || !brief) throw notFound();
    return { campaign, brief };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.campaign.name ?? "Brief"} — CrowdMind` },
      { name: "description", content: "Fictional brief, questions, sources and review constraints." },
    ],
  }),
  component: BriefDetail,
});

function BriefDetail() {
  const { campaign, brief } = Route.useLoaderData();
  const fields: [string, string[]][] = [
    ["Objectives", brief.objectives],
    ["Voter questions", brief.questions],
    ["Guidelines", brief.guidelines],
    ["Restrictions", brief.restrictions],
  ];
  return (
    <>
      <SampleNotice />
      <PageHeader
        title={campaign.name}
        sub={`${campaign.topic} · ${campaign.status} · version ${campaign.version}`}
      />
      <Tabs defaultValue="brief">
        <TabsList>
          <TabsTrigger value="brief">Brief</TabsTrigger>
          <TabsTrigger value="sources">Sources & files</TabsTrigger>
        </TabsList>
        <TabsContent value="brief" className="mt-4 grid gap-4 md:grid-cols-2">
          {fields.map(([title, items]) => (
            <Panel key={title} title={title}>
              <ul className="list-disc space-y-1 pl-4 text-sm">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Panel>
          ))}
        </TabsContent>
        <TabsContent value="sources" className="mt-4 grid gap-4 md:grid-cols-2">
          <Panel title="Source references">
            <ul className="list-disc space-y-1 pl-4 text-sm">
              {brief.sources.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </Panel>
          <Panel title="Files">
            {brief.assets.map((file) => (
              <div key={file} className="flex items-center gap-3 border-b py-2.5 text-sm last:border-0">
                <FileText className="size-4 text-muted-foreground" />
                {file}
                <span className="ml-auto">
                  <Pill>Demo</Pill>
                </span>
              </div>
            ))}
          </Panel>
        </TabsContent>
      </Tabs>
    </>
  );
}
