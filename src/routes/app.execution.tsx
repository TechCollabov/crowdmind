import { createFileRoute } from "@tanstack/react-router";
import { CivicTimeline } from "@/components/civic-overview";

export const Route = createFileRoute("/app/execution")({
  head: () => ({ meta: [
    { title: "Review timeline — CrowdMind" },
    { name: "description", content: "Human review stages with no automated distribution." },
    { property: "og:title", content: "Review timeline — CrowdMind" },
    { property: "og:description", content: "Human review stages with no automated distribution." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicTimeline,
});
