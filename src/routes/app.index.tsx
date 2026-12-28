import { createFileRoute } from "@tanstack/react-router";
import { CivicDashboard } from "@/components/civic-overview";

export const Route = createFileRoute("/app/")({
  head: () => ({ meta: [
    { title: "Message testing dashboard — CrowdMind" },
    { name: "description", content: "Test honest campaign messages with simulated groups of undecided voters. Fictional demo data." },
    { property: "og:title", content: "Message testing dashboard — CrowdMind" },
    { property: "og:description", content: "Test honest campaign messages with simulated groups of undecided voters. Fictional demo data." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicDashboard,
});
