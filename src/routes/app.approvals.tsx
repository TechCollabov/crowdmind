import { createFileRoute } from "@tanstack/react-router";
import { CivicApprovals } from "@/components/civic-review";

export const Route = createFileRoute("/app/approvals")({
  head: () => ({ meta: [
    { title: "Named human review — CrowdMind" },
    { name: "description", content: "Demo sign-off only, not securely enforced approval." },
    { property: "og:title", content: "Named human review — CrowdMind" },
    { property: "og:description", content: "Demo sign-off only, not securely enforced approval." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: CivicApprovals,
});
