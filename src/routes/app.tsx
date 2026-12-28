import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import {
  LayoutDashboard, FolderKanban, Users, Network, FlaskConical, Layers, CalendarClock,
  FileOutput, LineChart, Lightbulb, CheckSquare, ScrollText, Settings, ShieldCheck, HeartHandshake,
} from "lucide-react";
import { workspace } from "@/lib/sample-data";
import { DemoProvider } from "@/components/demo-state";

const nav = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/app/campaigns", label: "Briefs & sources", icon: FolderKanban },
  { to: "/app/audience", label: "Voter questions", icon: Users },
  { to: "/app/network", label: "Evidence map", icon: Network },
  { to: "/app/simulations", label: "Clarity review", icon: FlaskConical },
  { to: "/app/creatives", label: "Message compare", icon: Layers },
  { to: "/app/recommendations", label: "Revision notes", icon: Lightbulb },
  { to: "/app/guardrails", label: "Guardrail check", icon: ShieldCheck },
  { to: "/app/approvals", label: "Human review", icon: CheckSquare },
  { to: "/app/channels", label: "Export & disclosure", icon: FileOutput },
  { to: "/app/performance", label: "Prediction vs reality", icon: LineChart },
  { to: "/app/execution", label: "Review timeline", icon: CalendarClock },
  { to: "/app/audit", label: "Activity log", icon: ScrollText },
  { to: "/app/trust", label: "Trust & limits", icon: HeartHandshake },
  { to: "/app/settings", label: "Settings & country rules", icon: Settings },
] as const;

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <Link to="/" className="flex items-center gap-2 px-4 py-4">
          <span className="grid size-7 place-items-center rounded bg-primary font-mono text-xs font-bold text-primary-foreground">CM</span>
          <span className="font-display font-semibold">CrowdMind</span>
        </Link>
        <div className="mx-3 mb-3 rounded-md border border-sidebar-border px-3 py-2 text-xs">
          <div className="text-sidebar-foreground">{workspace.name}</div>
          <div className="text-muted-foreground">{workspace.plan}</div>
        </div>
        <nav className="flex-1 space-y-0.5 overflow-y-auto px-2">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              activeOptions={{ exact: "exact" in n }}
              className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
            >
              <n.icon className="size-4" />
              {n.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 flex-1 grid-bg">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <DemoProvider>
            <Outlet />
          </DemoProvider>
        </div>
      </main>
    </div>
  );
}
