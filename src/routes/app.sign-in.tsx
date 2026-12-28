import { createFileRoute } from "@tanstack/react-router";
import { SignIn } from "@/components/campaign/sign-in";

export const Route = createFileRoute("/app/sign-in")({
  head: () => ({ meta: [
    { title: "Sign-in and verification — CrowdMind" },
    { name: "description", content: "Demo roles and campaign verification. No real accounts." },
    { property: "og:title", content: "Sign-in and verification — CrowdMind" },
    { property: "og:description", content: "Demo roles and campaign verification. No real accounts." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: SignIn,
});
