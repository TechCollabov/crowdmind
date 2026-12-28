import { createFileRoute } from "@tanstack/react-router";
import { NoAds } from "@/components/campaign/no-ads";

export const Route = createFileRoute("/app/no-ads")({
  head: () => ({ meta: [
    { title: "No-ads mode — CrowdMind" },
    { name: "description", content: "One message turned into drafts for channels that are free to place. Demo only." },
    { property: "og:title", content: "No-ads mode — CrowdMind" },
    { property: "og:description", content: "One message turned into drafts for channels that are free to place. Demo only." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: NoAds,
});
