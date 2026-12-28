import { createFileRoute } from "@tanstack/react-router";
import { CivicAudit } from "@/components/civic-overview";

export const Route = createFileRoute("/app/audit")({
  head: () => ({ meta: [
    { title: "Demo activity & refusal log — CrowdMind" },
    { name: "description", content: "Session-only review actions and example refusals." },
    { property: "og:title", content: "Demo activity & refusal log — CrowdMind" },
    { property: "og:description", content: "Session-only review actions and example refusals." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicAudit,
});
