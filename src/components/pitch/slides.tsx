import type { ReactNode } from "react";

// Investor pitch deck. Every figure is a marked placeholder — never invent numbers.

function Ph({ children }: { children: ReactNode }) {
  return <span className="rounded border border-dashed border-warning/70 bg-warning/10 px-3 py-1 font-mono text-warning">[{children} — replace]</span>;
}

export function SlideLayout({ n, children, kicker }: { n: number; kicker?: string; children: ReactNode }) {
  return (
    <div className="slide-content grid-bg bg-background font-sans text-foreground">
      <div className="absolute inset-x-[120px] top-[64px] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="grid size-12 place-items-center rounded bg-primary font-mono text-[20px] font-bold text-primary-foreground">CM</span>
          <span className="slide-chrome font-display font-semibold">CrowdMind</span>
        </div>
        {kicker && <span className="slide-kicker font-mono text-primary">{kicker}</span>}
      </div>
      <div className="absolute inset-x-[120px] top-[170px] bottom-[130px]">{children}</div>
      <div className="slide-chrome absolute inset-x-[120px] bottom-[56px] flex justify-between font-mono text-muted-foreground">
        <span>Investor deck · Confidential draft</span>
        <span>{String(n).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

function Card({ title, children, tone = "border" }: { title: string; children: ReactNode; tone?: string }) {
  return (
    <div className={`rounded-xl border ${tone} bg-card p-10`}>
      <div className="slide-subtitle font-display">{title}</div>
      <div className="slide-body mt-5 text-muted-foreground">{children}</div>
    </div>
  );
}

const Title = ({ children }: { children: ReactNode }) => <h2 className="slide-title max-w-[1500px] font-display font-semibold">{children}</h2>;

export const slides: { title: string; render: (n: number) => ReactNode }[] = [
  {
    title: "CrowdMind",
    render: (n) => (
      <SlideLayout n={n} kicker="Seed round">
        <div className="flex h-full flex-col justify-center">
          <h1 className="slide-title-lg max-w-[1500px] font-display font-semibold">
            Test campaigns on a simulated crowd. <span className="text-primary">Then prove it on the real one.</span>
          </h1>
          <p className="slide-body-lg mt-12 max-w-[1100px] text-muted-foreground">Synthetic audience intelligence and governed campaign execution for agencies and brands.</p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Problem",
    render: (n) => (
      <SlideLayout n={n} kicker="Problem">
        <Title>Marketers spend first and learn later.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Slow">Pre-testing creative with real panels takes weeks, so most teams skip it.</Card>
          <Card title="Expensive">Learning happens with live media budget, after money is already spent.</Card>
          <Card title="Disconnected">Research, creative, launch and results live in separate tools and teams.</Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Solution",
    render: (n) => (
      <SlideLayout n={n} kicker="Solution">
        <Title>One loop from brief to <span className="text-primary">real results.</span></Title>
        <div className="mt-20 flex items-center gap-4">
          {["Brief", "Synthetic audience", "Simulation", "Governed launch", "Real feedback"].map((s, i, a) => (
            <div key={s} className="flex items-center gap-4">
              <div className="rounded-xl border border-primary/50 bg-card px-8 py-10 text-center">
                <div className="slide-caption font-mono text-primary">0{i + 1}</div>
                <div className="slide-body mt-2 font-display">{s}</div>
              </div>
              {i < a.length - 1 && <span className="slide-subtitle text-primary">→</span>}
            </div>
          ))}
        </div>
        <p className="slide-body mt-16 max-w-[1100px] text-muted-foreground">Each cycle's real outcomes recalibrate the next simulation.</p>
      </SlideLayout>
    ),
  },
  {
    title: "How it works",
    render: (n) => (
      <SlideLayout n={n} kicker="How it works">
        <Title>Every finding says where it came from.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Simulated" tone="border-simulated/60">Synthetic personas react to creative. Directional, never presented as a result.</Card>
          <Card title="Research" tone="border-research/60">Grounded in licensed studies and client surveys, with sources and confidence.</Card>
          <Card title="Actual" tone="border-actual/60">Live campaign performance that tests and corrects the simulation.</Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Product",
    render: (n) => (
      <SlideLayout n={n} kicker="Product">
        <div className="grid h-full grid-cols-[1fr_1.3fr] gap-16">
          <div>
            <Title>The optimisation loop, working today.</Title>
            <ul className="slide-body mt-12 space-y-5 text-muted-foreground">
              <li>Score creatives by audience segment</li>
              <li>Get explained recommendations</li>
              <li>Apply, version and re-run</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-caption flex justify-between font-mono text-muted-foreground"><span>Demo campaign · Nova Cola</span><span className="text-simulated">SIMULATED</span></div>
            {["Relevance", "Brand fit", "Attention", "Stated intent"].map((m, i) => (
              <div key={m} className="mt-8">
                <div className="slide-caption">{m}</div>
                <div className="mt-3 h-5 rounded bg-muted"><div className="h-5 rounded bg-simulated" style={{ width: `${70 - i * 12}%` }} /></div>
              </div>
            ))}
            <div className="slide-caption mt-10 rounded border border-primary/50 p-5">Recommendation · v2 → v3 · targets 18–24</div>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Trust and governance",
    render: (n) => (
      <SlideLayout n={n} kicker="Governance">
        <Title>Autonomy, inside limits you set.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Autonomous">The agent acts on its own within budget and policy caps.</Card>
          <Card title="Approval">The agent proposes; a human approves or rejects.</Card>
          <Card title="Manual">The agent only recommends.</Card>
        </div>
        <p className="slide-body mt-14 text-muted-foreground">Plus a full audit log and an emergency pause on every campaign.</p>
      </SlideLayout>
    ),
  },
  {
    title: "Honesty principle",
    render: (n) => (
      <SlideLayout n={n} kicker="Principle">
        <div className="flex h-full flex-col justify-center">
          <p className="slide-title max-w-[1500px] font-display font-semibold">A simulation is a hypothesis. <span className="text-primary">Only reality is a result.</span></p>
          <p className="slide-body-lg mt-12 max-w-[1200px] text-muted-foreground">We track predicted against actual for every launch, and publish where the model was wrong.</p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Market",
    render: (n) => (
      <SlideLayout n={n} kicker="Market">
        <Title>A large, underserved spend.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          {["TAM", "SAM", "SOM"].map((k) => (
            <div key={k} className="rounded-xl border bg-card p-10">
              <div className="slide-kicker font-mono text-primary">{k}</div>
              <div className="slide-body mt-8"><Ph>{k} value</Ph></div>
              <div className="slide-caption mt-6 text-muted-foreground"><Ph>source</Ph></div>
            </div>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Business model",
    render: (n) => (
      <SlideLayout n={n} kicker="Business model">
        <Title>Seat-based SaaS plus usage.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          {["Team", "Agency", "Enterprise"].map((t) => (
            <Card key={t} title={t}><Ph>price / month</Ph><div className="mt-6"><Ph>what's included</Ph></div></Card>
          ))}
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Traction and roadmap",
    render: (n) => (
      <SlideLayout n={n} kicker="Traction">
        <div className="grid h-full grid-cols-2 gap-16">
          <div>
            <Title>Where we are.</Title>
            <ul className="slide-body mt-12 space-y-6">
              <li>✓ Working workspace interface</li>
              <li>✓ Simulation and optimisation demo</li>
              <li><Ph>pilots / LOIs</Ph></li>
              <li><Ph>revenue or waitlist</Ph></li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-kicker font-mono text-primary">Next milestones</div>
            <ul className="slide-body mt-8 space-y-6 text-muted-foreground">
              <li>Team workspaces and sign-in</li>
              <li>AI brief extraction</li>
              <li>Meta and TikTok integrations</li>
              <li>Validation against human panels</li>
            </ul>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Competition",
    render: (n) => (
      <SlideLayout n={n} kicker="Competition">
        <Title>We connect what others split.</Title>
        <table className="slide-body mt-14 w-full">
          <thead className="slide-caption text-left font-mono text-muted-foreground">
            <tr><th className="pb-5"></th><th>Simulate</th><th>Execute</th><th>Learn from actuals</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[["Survey & panel tools", "✓", "–", "–"], ["Ad management tools", "–", "✓", "✓"], ["AI copy generators", "–", "–", "–"], ["CrowdMind", "✓", "✓", "✓"]].map((r) => (
              <tr key={r[0]} className={r[0] === "CrowdMind" ? "text-primary" : ""}>{r.map((c, i) => <td key={i} className="py-6">{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </SlideLayout>
    ),
  },
  {
    title: "Team and the ask",
    render: (n) => (
      <SlideLayout n={n} kicker="The ask">
        <div className="grid h-full grid-cols-2 gap-16">
          <div>
            <Title>Team</Title>
            <div className="slide-body mt-12 space-y-6"><div><Ph>Founder · role</Ph></div><div><Ph>Founder · role</Ph></div><div><Ph>Advisor</Ph></div></div>
          </div>
          <div className="rounded-xl border border-primary/60 bg-card p-12">
            <div className="slide-kicker font-mono text-primary">Raising</div>
            <div className="slide-subtitle mt-6"><Ph>amount</Ph></div>
            <div className="slide-body mt-10 text-muted-foreground">Use of funds</div>
            <div className="slide-body mt-4"><Ph>split</Ph></div>
          </div>
        </div>
      </SlideLayout>
    ),
  },
];
