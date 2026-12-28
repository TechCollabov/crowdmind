import { createFileRoute } from "@tanstack/react-router";
import { CivicEvidenceMap } from "@/components/civic-overview";

export const Route = createFileRoute("/app/network")({
  head: () => ({ meta: [
    { title: "Evidence map — CrowdMind" },
    { name: "description", content: "Illustrative document-to-question relationships, not social influence." },
    { property: "og:title", content: "Evidence map — CrowdMind" },
    { property: "og:description", content: "Illustrative document-to-question relationships, not social influence." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicEvidenceMap,
});
