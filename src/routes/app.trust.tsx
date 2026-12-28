import { createFileRoute } from "@tanstack/react-router";
import { CivicTrust } from "@/components/civic-overview";

export const Route = createFileRoute("/app/trust")({
  head: () => ({ meta: [
    { title: "What CrowdMind does and refuses — CrowdMind" },
    { name: "description", content: "Public civic-information demo boundaries and limitations." },
    { property: "og:title", content: "What CrowdMind does and refuses — CrowdMind" },
    { property: "og:description", content: "Public civic-information demo boundaries and limitations." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicTrust,
});
