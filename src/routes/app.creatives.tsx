import { createFileRoute } from "@tanstack/react-router";
import { CivicCompare } from "@/components/civic-review";

export const Route = createFileRoute("/app/creatives")({
  head: () => ({ meta: [
    { title: "Message compare — CrowdMind" },
    { name: "description", content: "Compare neutral civic-information drafts and editorial notes." },
    { property: "og:title", content: "Message compare — CrowdMind" },
    { property: "og:description", content: "Compare neutral civic-information drafts and editorial notes." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicCompare,
});
