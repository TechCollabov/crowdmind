import { createFileRoute } from "@tanstack/react-router";
import { CivicCampaigns } from "@/components/civic-overview";

export const Route = createFileRoute("/app/campaigns/")({
  head: () => ({ meta: [
    { title: "Briefings & sources — CrowdMind" },
    { name: "description", content: "Inspect fictional briefs, source references and review constraints." },
    { property: "og:title", content: "Briefings & sources — CrowdMind" },
    { property: "og:description", content: "Inspect fictional briefs, source references and review constraints." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicCampaigns,
});
