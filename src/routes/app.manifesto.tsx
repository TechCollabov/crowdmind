import { createFileRoute } from "@tanstack/react-router";
import { ManifestoChat } from "@/components/campaign/manifesto-chat";

export const Route = createFileRoute("/app/manifesto")({
  head: () => ({ meta: [
    { title: "Ask the manifesto — CrowdMind" },
    { name: "description", content: "A chatbot that only answers from the manifesto. Demo with scripted answers." },
    { property: "og:title", content: "Ask the manifesto — CrowdMind" },
    { property: "og:description", content: "A chatbot that only answers from the manifesto. Demo with scripted answers." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ManifestoChat,
});
