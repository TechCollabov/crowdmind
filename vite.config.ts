// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// The free public demo: plain files for GitHub Pages, with no server. See docs/deployment.md.
const staticBase = process.env["STATIC_BASE"];

export default defineConfig({
  ...(staticBase ? { nitro: false as const, vite: { base: staticBase } } : {}),
  tanstackStart: {
    ...(staticBase
      ? {
          prerender: {
            enabled: true,
            crawlLinks: true,
            failOnError: true,
            // The print view would overwrite the normal deck, as both are the same file.
            filter: ({ path }: { path: string }) => !path.includes("print"),
          },
        }
      : {}),
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
