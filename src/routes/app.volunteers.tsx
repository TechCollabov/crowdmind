import { createFileRoute } from "@tanstack/react-router";
import { Volunteers } from "@/components/campaign/volunteers";

export const Route = createFileRoute("/app/volunteers")({
  head: () => ({ meta: [
    { title: "Volunteer tools — CrowdMind" },
    { name: "description", content: "Honest conversation guides and shifts for volunteers. Demo data." },
    { property: "og:title", content: "Volunteer tools — CrowdMind" },
    { property: "og:description", content: "Honest conversation guides and shifts for volunteers. Demo data." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: Volunteers,
});
