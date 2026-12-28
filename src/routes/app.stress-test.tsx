import { createFileRoute } from "@tanstack/react-router";
import { StressTestPage } from "@/components/crowd/stress-test";

export const Route = createFileRoute("/app/stress-test")({
  head: () => ({
    meta: [
      { title: "Opponent stress test — CrowdMind" },
      {
        name: "description",
        content:
          "See fair criticisms of a campaign message, find claims without a source and improve it. Simulated demo data.",
      },
      { property: "og:title", content: "Opponent stress test — CrowdMind" },
      {
        property: "og:description",
        content:
          "See fair criticisms of a campaign message, find claims without a source and improve it. Simulated demo data.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: StressTestPage,
});
