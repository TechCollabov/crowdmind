import { createFileRoute } from "@tanstack/react-router";
import { healthResponse } from "@/lib/regions";

// The host checks this before sending visitors to a new version.
export const Route = createFileRoute("/healthz")({
  server: { handlers: { GET: () => healthResponse(process.env["CROWDMIND_REGION"]) } },
});
