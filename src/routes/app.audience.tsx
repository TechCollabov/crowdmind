import { createFileRoute } from "@tanstack/react-router";
import { CivicContext } from "@/components/civic-overview";

export const Route = createFileRoute("/app/audience")({
  head: () => ({ meta: [
    { title: "Aggregate context — CrowdMind" },
    { name: "description", content: "Topic-level questions without voter records or targeting." },
    { property: "og:title", content: "Aggregate context — CrowdMind" },
    { property: "og:description", content: "Topic-level questions without voter records or targeting." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicContext,
});
