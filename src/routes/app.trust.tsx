import { createFileRoute } from "@tanstack/react-router";
import { CivicTrust } from "@/components/civic-overview";

export const Route = createFileRoute("/app/trust")({
  head: () => ({ meta: [
    { title: "What CrowdMind does and refuses — CrowdMind" },
    { name: "description", content: "What the message testing demo does, what it refuses to do, and its limits." },
    { property: "og:title", content: "What CrowdMind does and refuses — CrowdMind" },
    { property: "og:description", content: "What the message testing demo does, what it refuses to do, and its limits." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicTrust,
});
