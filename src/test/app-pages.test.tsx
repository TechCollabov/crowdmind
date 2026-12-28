import { QueryClient } from "@tanstack/react-query";
import { createMemoryHistory, createRouter } from "@tanstack/react-router";
import { renderToString } from "react-dom/server";
import { RouterProvider } from "@tanstack/react-router";
import { describe, expect, it, vi } from "vitest";

import { campaigns } from "@/lib/sample-data";
import { routeTree } from "@/routeTree.gen";

// Server functions need the app's build. The Docker check in CI covers the real one.
vi.mock("@/lib/current-region", async () => {
  const { regions } = await import("@/lib/regions");
  return { currentRegion: async () => regions["us"] };
});

const pages: [string, string][] = [
  ["/app", "Message testing dashboard"],
  ["/app/crowd", "Live crowd"],
  ["/app/heatmap", "Message heatmap"],
  ["/app/stress-test", "Opponent stress test"],
  ["/app/campaigns", "Messages &amp; sources"],
  ["/app/audience", "Voter questions"],
  ["/app/network", "Evidence map"],
  ["/app/simulations", "Clarity review"],
  ["/app/creatives", "Message compare"],
  ["/app/recommendations", "Revision notes"],
  ["/app/guardrails", "Guardrail &amp; claim-check demo"],
  ["/app/approvals", "Named human review"],
  ["/app/channels", "Export formats"],
  ["/app/performance", "Prediction vs reality"],
  ["/app/learning", "Learning from surveys"],
  ["/app/surveys", "Opt-in survey"],
  ["/app/manifesto", "Ask the manifesto"],
  ["/app/listening", "Listening dashboard"],
  ["/app/volunteers", "Volunteer tools"],
  ["/app/no-ads", "No-ads mode"],
  ["/app/sign-in", "Sign-in and verification"],
  ["/app/plans", "Plans and who it"],
  ["/app/execution", "Review timeline"],
  ["/app/audit", "Demo activity"],
  ["/app/trust", "What CrowdMind does"],
  ["/app/settings", "Demo settings"],
  ...campaigns.map((c): [string, string] => [`/app/campaigns/${c.id}`, c.name]),
];

describe("Workspace pages render", () => {
  it.each(pages)("%s", async (path, heading) => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: [path] }),
      isServer: true,
    });
    await router.load();
    const html = renderToString(<RouterProvider router={router} />);
    const h1 = html.match(/<h1[^>]*>(.*?)<\/h1>/)?.[1] ?? "";
    expect(h1).toContain(heading);
  });
});
