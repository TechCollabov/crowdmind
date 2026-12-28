import { createFileRoute } from "@tanstack/react-router";
import { CivicExport } from "@/components/civic-review";

export const Route = createFileRoute("/app/channels")({
  head: () => ({ meta: [
    { title: "Export formats & disclosure preview — CrowdMind" },
    { name: "description", content: "Preview fictional output with attribution and AI disclosure; no publishing." },
    { property: "og:title", content: "Export formats & disclosure preview — CrowdMind" },
    { property: "og:description", content: "Preview fictional output with attribution and AI disclosure; no publishing." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicExport,
});
