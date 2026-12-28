import { createFileRoute } from "@tanstack/react-router";
import { CivicClarity } from "@/components/civic-review";

export const Route = createFileRoute("/app/simulations")({
  head: () => ({ meta: [
    { title: "Clarity review — CrowdMind" },
    { name: "description", content: "Fixed illustrative clarity scores, never vote predictions." },
    { property: "og:title", content: "Clarity review — CrowdMind" },
    { property: "og:description", content: "Fixed illustrative clarity scores, never vote predictions." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicClarity,
});
