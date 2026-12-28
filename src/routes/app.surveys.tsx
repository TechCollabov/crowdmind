import { createFileRoute } from "@tanstack/react-router";
import { OptInSurvey } from "@/components/campaign/survey";

export const Route = createFileRoute("/app/surveys")({
  head: () => ({ meta: [
    { title: "Opt-in survey — CrowdMind" },
    { name: "description", content: "Check a message with people who chose to take part. Demo with invented answers." },
    { property: "og:title", content: "Opt-in survey — CrowdMind" },
    { property: "og:description", content: "Check a message with people who chose to take part. Demo with invented answers." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: OptInSurvey,
});
