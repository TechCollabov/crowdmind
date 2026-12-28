import { createFileRoute } from "@tanstack/react-router";
import { CivicRevisions } from "@/components/civic-overview";

export const Route = createFileRoute("/app/recommendations")({
  head: () => ({ meta: [
    { title: "Revision notes — CrowdMind" },
    { name: "description", content: "Neutral editorial suggestions with clearly labelled limitations." },
    { property: "og:title", content: "Revision notes — CrowdMind" },
    { property: "og:description", content: "Neutral editorial suggestions with clearly labelled limitations." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicRevisions,
});
