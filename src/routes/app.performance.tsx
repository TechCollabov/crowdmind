import { createFileRoute } from "@tanstack/react-router";
import { PredictionVsReality } from "@/components/crowd/prediction-vs-reality";

export const Route = createFileRoute("/app/performance")({
  head: () => ({ meta: [
    { title: "Prediction vs reality — CrowdMind" },
    { name: "description", content: "Fictional simulated and survey results side by side, with average error and every miss shown." },
    { property: "og:title", content: "Prediction vs reality — CrowdMind" },
    { property: "og:description", content: "Fictional simulated and survey results side by side, with average error and every miss shown." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: PredictionVsReality,
});
