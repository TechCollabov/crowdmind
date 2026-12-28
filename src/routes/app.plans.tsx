import { createFileRoute } from "@tanstack/react-router";
import { Plans } from "@/components/campaign/plans";

export const Route = createFileRoute("/app/plans")({
  head: () => ({ meta: [
    { title: "Plans and who it's for — CrowdMind" },
    { name: "description", content: "Proposed plans, the same for every party. Not yet tested with customers." },
    { property: "og:title", content: "Plans and who it's for — CrowdMind" },
    { property: "og:description", content: "Proposed plans, the same for every party. Not yet tested with customers." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Plans,
});
