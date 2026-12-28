import { createFileRoute } from "@tanstack/react-router";
import { Listening } from "@/components/campaign/listening";

export const Route = createFileRoute("/app/listening")({
  head: () => ({ meta: [
    { title: "Listening dashboard — CrowdMind" },
    { name: "description", content: "What people ask a campaign about, by topic and never by person. Demo data." },
    { property: "og:title", content: "Listening dashboard — CrowdMind" },
    { property: "og:description", content: "What people ask a campaign about, by topic and never by person. Demo data." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Listening,
});
