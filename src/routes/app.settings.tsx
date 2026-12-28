import { createFileRoute } from "@tanstack/react-router";
import { CivicSettings } from "@/components/civic-overview";
import { currentRegion } from "@/lib/current-region";

export const Route = createFileRoute("/app/settings")({
  head: () => ({ meta: [
    { title: "Demo settings & country checklist — CrowdMind" },
    { name: "description", content: "Illustrative verification controls; confirm requirements with legal counsel." },
    { property: "og:title", content: "Demo settings & country checklist — CrowdMind" },
    { property: "og:description", content: "Illustrative verification controls; confirm requirements with legal counsel." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  loader: () => currentRegion(),
  component: Settings,
});

function Settings() {
  return <CivicSettings region={Route.useLoaderData()} />;
}
