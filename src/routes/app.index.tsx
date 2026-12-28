import { createFileRoute } from "@tanstack/react-router";
import { CivicDashboard } from "@/components/civic-overview";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [
    { title: "Civic information dashboard — CrowdMind" },
    { name: "description", content: "A fictional civic-information review demo." },
    { property: "og:title", content: "Civic information dashboard — CrowdMind" },
    { property: "og:description", content: "A fictional civic-information review demo." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicDashboard,
});
