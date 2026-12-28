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
        <span>Investor deck · Demo concept · No live enforcement</span>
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
      <SlideLayout n={n} kicker="Concept · Demo only">
        <div className="flex h-full flex-col justify-center">
          <h1 className="slide-title-lg max-w-[1500px] font-display font-semibold">
            Know what undecided voters <span className="text-primary">need to hear answered.</span>
          </h1>
          <p className="slide-body-lg mt-12 max-w-[1100px] text-muted-foreground">Review public campaign information for factual support, plain-language clarity and unanswered policy questions. Demo concept for campaigns, parties and advocacy groups.</p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Problem",
    render: (n) => (
      <SlideLayout n={n} kicker="Problem">
        <Title>Public policy information needs clearer answers.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Slow">Checking factual claims requires careful source review.</Card>
          <Card title="Expensive">Unclear policy explanations leave public questions unanswered.</Card>
          <Card title="Disconnected">Polling, message drafting, fact-checking and results sit in separate tools.</Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Solution",
    render: (n) => (
      <SlideLayout n={n} kicker="Solution">
        <Title>One loop from brief to <span className="text-primary">real voter feedback.</span></Title>
        <div className="mt-20 flex items-center gap-4">
          {["Brief", "Source review", "Clarity review", "Approval & export", "Learn"].map((s, i, a) => (
            <div key={s} className="flex items-center gap-4">
              <div className="rounded-xl border border-primary/50 bg-card px-8 py-10 text-center">
                <div className="slide-caption font-mono text-primary">0{i + 1}</div>
                <div className="slide-body mt-2 font-display">{s}</div>
              </div>
              {i < a.length - 1 && <span className="slide-subtitle text-primary">→</span>}
            </div>
          ))}
        </div>
        <p className="slide-body mt-16 max-w-[1100px] text-muted-foreground">Proposed workflow: review evidence, record human approval and collect aggregate comprehension feedback.</p>
      </SlideLayout>
    ),
  },
  {
    title: "How it works",
    render: (n) => (
      <SlideLayout n={n} kicker="How it works">
        <Title>Every finding says where it came from.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Simulated" tone="border-simulated/60">Illustrative examples only. No voter segmentation, persuasion scoring or vote prediction.</Card>
          <Card title="Research" tone="border-research/60">Built only from public polling or consented survey data, with the source shown.</Card>
          <Card title="Actual" tone="border-actual/60">Consented aggregate comprehension feedback. No real survey results are connected in this demo.</Card>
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
            <Title>The message lab.</Title>
            <ul className="slide-body mt-12 space-y-5 text-muted-foreground">
              <li>Review plain-language clarity</li>
              <li>Record unanswered policy questions</li>
              <li>Every factual claim needs a source</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-caption flex justify-between font-mono text-muted-foreground"><span>DEMO · Message comparison</span><span className="text-simulated">SIMULATED</span></div>
            {["Plain-language clarity", "Source for each factual claim", "Unanswered policy questions", "Human review record"].map((m) => (
              <div key={m} className="slide-body mt-8 border-b border-border pb-4">{m}<span className="slide-caption ml-4 text-muted-foreground">Not reviewed</span></div>
            ))}
            <div className="slide-caption mt-10 rounded border border-primary/50 p-5">Unanswered question · “How will this be paid for?”</div>
          </div>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Trust and governance",
    render: (n) => (
      <SlideLayout n={n} kicker="Governance">
        <Title>A named person approves everything.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Verified campaigns">Proposed requirement: admin verification before export. No verification is enforced in this demo.</Card>
          <Card title="Human approval">No autonomous mode. Every item needs a named approver.</Card>
          <Card title="Export only">With a “paid for by” line and AI disclosure. No auto-posting, bots or DMs.</Card>
        </div>
        <p className="slide-body mt-14 text-muted-foreground">Proposed safeguards, not implemented controls. No sign-in, verified accounts or live export in this demo.</p>
      </SlideLayout>
    ),
  },
  {
    title: "Honesty principle",
    render: (n) => (
      <SlideLayout n={n} kicker="Principle">
        <div className="flex h-full flex-col justify-center">
          <p className="slide-title max-w-[1500px] font-display font-semibold">What we refuse to do <span className="text-primary">is the product.</span></p>
          <p className="slide-body-lg mt-12 max-w-[1200px] text-muted-foreground">No voter files, no individual profiles, no targeting by sensitive traits, no false voting information, no deepfakes.</p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Market",
    render: (n) => (
      <SlideLayout n={n} kicker="Market">
        <Title>[Market headline — replace]</Title>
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
        <Title>[Pricing model — replace]</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          {["Plan 1", "Plan 2", "Plan 3"].map((t) => (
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
              <li>✓ Working demo workspace</li>
              <li>✓ Investor deck</li>
              <li><Ph>pilots / LOIs</Ph></li>
              <li><Ph>revenue or waitlist</Ph></li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-kicker font-mono text-primary">Next milestones</div>
            <ul className="slide-body mt-8 space-y-6 text-muted-foreground">
              <li>Demo verification status, no sign-in</li>
              <li>Message lab and claim check</li>
              <li>Approval-only export</li>
              <li>Aggregate comprehension feedback</li>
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
        <Title>Positioning to validate.</Title>
        <table className="slide-body mt-14 w-full">
          <thead className="slide-caption text-left font-mono text-muted-foreground">
            <tr><th className="pb-5"></th><th>Clarity review</th><th>Claim check</th><th>Learn from actuals</th></tr>
          </thead>
          <tbody className="divide-y divide-border">
            {[["Polling firms", "–", "–", "✓"], ["Fact-checking tools", "–", "✓", "–"], ["AI copy generators", "–", "–", "–"], ["CrowdMind concept", "Planned", "Planned", "Planned"]].map((r) => (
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
