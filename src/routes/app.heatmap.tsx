import { createFileRoute } from "@tanstack/react-router";
import { MessageHeatmap } from "@/components/crowd/message-heatmap";

export const Route = createFileRoute("/app/heatmap")({
  head: () => ({
    meta: [
      { title: "Message heatmap — CrowdMind" },
      {
        name: "description",
        content:
          "Compare up to five messages across broad groups of fictional personas. Simulated demo data.",
      },
      { property: "og:title", content: "Message heatmap — CrowdMind" },
      {
        property: "og:description",
        content:
          "Compare up to five messages across broad groups of fictional personas. Simulated demo data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MessageHeatmap,
});
