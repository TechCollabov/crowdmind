import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import {
  LayoutDashboard, FolderKanban, Users, Network, FlaskConical, Layers, CalendarClock,
  FileOutput, LineChart, Lightbulb, CheckSquare, ScrollText, Settings, ShieldCheck, HeartHandshake, Menu, UsersRound, Grid3x3, Swords, TrendingDown,
  ClipboardList, MessageCircleQuestion, Ear, Handshake, MegaphoneOff, KeyRound, Tags,
} from "lucide-react";
import { useState } from "react";
import { workspace } from "@/lib/sample-data";
import { DemoProvider } from "@/components/demo-state";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const nav = [
  { title: "Test a message", links: [
    { to: "/app", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { to: "/app/crowd", label: "Live crowd", icon: UsersRound },
    { to: "/app/stress-test", label: "Stress test", icon: Swords },
    { to: "/app/heatmap", label: "Message heatmap", icon: Grid3x3 },
    { to: "/app/performance", label: "Prediction vs reality", icon: LineChart },
    { to: "/app/learning", label: "Learning from surveys", icon: TrendingDown },
  ] },
  { title: "Campaign tools", links: [
    { to: "/app/surveys", label: "Opt-in survey", icon: ClipboardList },
    { to: "/app/manifesto", label: "Ask the manifesto", icon: MessageCircleQuestion },
    { to: "/app/listening", label: "Listening dashboard", icon: Ear },
    { to: "/app/volunteers", label: "Volunteer tools", icon: Handshake },
    { to: "/app/no-ads", label: "No-ads mode", icon: MegaphoneOff },
  ] },
  { title: "Review and rules", links: [
    { to: "/app/sign-in", label: "Sign-in & verification", icon: KeyRound },
    { to: "/app/campaigns", label: "Messages & sources", icon: FolderKanban },
    { to: "/app/audience", label: "Voter questions", icon: Users },
    { to: "/app/network", label: "Evidence map", icon: Network },
    { to: "/app/simulations", label: "Clarity review", icon: FlaskConical },
    { to: "/app/creatives", label: "Message compare", icon: Layers },
    { to: "/app/recommendations", label: "Revision notes", icon: Lightbulb },
    { to: "/app/guardrails", label: "Guardrail check", icon: ShieldCheck },
    { to: "/app/approvals", label: "Human review", icon: CheckSquare },
    { to: "/app/channels", label: "Export & disclosure", icon: FileOutput },
    { to: "/app/execution", label: "Review timeline", icon: CalendarClock },
    { to: "/app/audit", label: "Activity log", icon: ScrollText },
    { to: "/app/plans", label: "Plans & who it's for", icon: Tags },
    { to: "/app/trust", label: "Trust & limits", icon: HeartHandshake },
    { to: "/app/settings", label: "Settings & country rules", icon: Settings },
  ] },
] as const;

export const Route = createFileRoute("/app")({
  component: AppLayout,
});

function Brand() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span className="grid size-7 place-items-center rounded bg-primary font-mono text-xs font-bold text-primary-foreground">CM</span>
      <span className="font-display font-semibold">CrowdMind</span>
    </Link>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav aria-label="Workspace" className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-2 pb-4">
      {nav.map((group) => (
        <div key={group.title} role="group" aria-label={group.title} className="space-y-0.5 pb-3">
          <div aria-hidden="true" className="px-2.5 pb-1 text-xs text-muted-foreground">{group.title}</div>
          {group.links.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              onClick={() => onNavigate?.()}
              activeOptions={{ exact: "exact" in n }}
              className="flex items-center gap-2.5 rounded-md px-2.5 py-2.5 text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground md:py-1.5"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
            >
              <n.icon className="size-4" />
              {n.label}
            </Link>
          ))}
        </div>
      ))}
    </nav>
  );
}

function MobileNav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-sidebar-border bg-sidebar px-4 py-2 md:hidden">
      <Brand />
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" className="size-11" aria-label="Open menu"><Menu className="size-5" /></Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex w-72 flex-col gap-3 bg-sidebar p-0 pt-4">
          <SheetTitle className="px-4 text-base">Workspace</SheetTitle>
          <SheetDescription className="px-4 text-xs">{workspace.name} · {workspace.plan}</SheetDescription>
          <NavLinks onNavigate={() => setOpen(false)} />
        </SheetContent>
      </Sheet>
    </header>
  );
}

function AppLayout() {
  return (
    <div className="min-h-screen md:flex">
      <MobileNav />
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar md:flex">
        <div className="px-4 py-4"><Brand /></div>
        <div className="mx-3 mb-3 rounded-md border border-sidebar-border px-3 py-2 text-xs">
          <div className="text-sidebar-foreground">{workspace.name}</div>
          <div className="text-muted-foreground">{workspace.plan}</div>
        </div>
        <NavLinks />
      </aside>
      <main className="min-w-0 flex-1 grid-bg">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
          <DemoProvider>
            <Outlet />
          </DemoProvider>
        </div>
      </main>
    </div>
  );
}
