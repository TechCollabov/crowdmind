import { createFileRoute } from "@tanstack/react-router";
import { LearningLoop } from "@/components/crowd/learning-loop";

const title = "Learning from surveys — CrowdMind";
const description =
  "A demo with invented surveys: how checking against real people could correct the simulation.";

export const Route = createFileRoute("/app/learning")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LearningLoop,
});
