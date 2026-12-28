import { createFileRoute } from "@tanstack/react-router";
import { CivicGuardrails } from "@/components/civic-review";

export const Route = createFileRoute("/app/guardrails")({
  head: () => ({ meta: [
    { title: "Guardrail & claim-check demo — CrowdMind" },
    { name: "description", content: "Local refusal examples; not authoritative fact checking." },
    { property: "og:title", content: "Guardrail & claim-check demo — CrowdMind" },
    { property: "og:description", content: "Local refusal examples; not authoritative fact checking." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicGuardrails,
});
