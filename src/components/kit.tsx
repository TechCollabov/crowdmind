import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { Provenance } from "@/lib/sample-data";

const provStyles: Record<Provenance, string> = {
  simulated: "text-simulated border-simulated/40 bg-simulated/10",
  research: "text-research border-research/40 bg-research/10",
  actual: "text-actual border-actual/40 bg-actual/10",
};
const provLabel: Record<Provenance, string> = {
  simulated: "Simulated",
  research: "Research",
  actual: "Actual performance",
};

export function Prov({ kind, className }: { kind: Provenance; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider", provStyles[kind], className)}>
      <span className="size-1.5 rounded-full bg-current" />
      {provLabel[kind]}
    </span>
  );
}

export function PageHeader({ title, sub, actions }: { title: string; sub?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        {sub && <p className="mt-1 max-w-2xl text-sm text-muted-foreground">{sub}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, right, children, className }: { title?: string; right?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-lg border bg-card", className)}>
      {title && (
        <header className="flex items-center justify-between gap-2 border-b px-4 py-3">
          <h2 className="text-sm font-medium">{title}</h2>
          {right}
        </header>
      )}
      <div className="p-4">{children}</div>
    </section>
  );
}

export function Stat({ label, value, hint, kind }: { label: string; value: string; hint?: string; kind?: Provenance }) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs text-muted-foreground">{label}</span>
        {kind && <Prov kind={kind} />}
      </div>
      <div className="mt-2 font-mono text-2xl">{value}</div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}

export function Meter({ value, kind = "simulated" }: { value: number; kind?: Provenance }) {
  const bg = { simulated: "bg-simulated", research: "bg-research", actual: "bg-actual" }[kind];
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
      <div className={cn("h-full rounded-full", bg)} style={{ width: `${Math.min(100, value * 100)}%` }} />
    </div>
  );
}

export function Pill({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "primary" | "warning" | "destructive" }) {
  const t = {
    muted: "bg-muted text-muted-foreground",
    primary: "bg-primary/15 text-primary",
    warning: "bg-warning/15 text-warning",
    destructive: "bg-destructive/15 text-destructive",
  }[tone];
  return <span className={cn("inline-flex whitespace-nowrap rounded px-2 py-0.5 text-xs font-medium", t)}>{children}</span>;
}

export function SampleNotice() {
  return (
    <div className="mb-6 rounded-md border border-dashed border-warning/40 bg-warning/5 px-3 py-2 text-xs text-warning">
      Preview with sample data. No real research, simulations, integrations or campaign results are connected yet.
    </div>
  );
}
