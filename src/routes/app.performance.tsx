import { createFileRoute } from "@tanstack/react-router";
import { CivicFeedback } from "@/components/civic-overview";

export const Route = createFileRoute("/app/performance")({
  head: () => ({ meta: [
    { title: "Feedback & calibration — CrowdMind" },
    { name: "description", content: "Illustrative comprehension feedback, not real survey results." },
    { property: "og:title", content: "Feedback & calibration — CrowdMind" },
    { property: "og:description", content: "Illustrative comprehension feedback, not real survey results." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicFeedback,
});
