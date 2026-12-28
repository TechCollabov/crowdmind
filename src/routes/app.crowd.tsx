import { createFileRoute } from "@tanstack/react-router";
import { LiveCrowd } from "@/components/crowd/live-crowd";

export const Route = createFileRoute("/app/crowd")({
  head: () => ({
    meta: [
      { title: "Live crowd — CrowdMind" },
      {
        name: "description",
        content:
          "See how 200 fictional personas might react to a campaign message. Simulated demo data.",
      },
      { property: "og:title", content: "Live crowd — CrowdMind" },
      {
        property: "og:description",
        content:
          "See how 200 fictional personas might react to a campaign message. Simulated demo data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LiveCrowd,
});
