import type { ReactNode } from "react";
import { MAX_SURVEYS, learningSteps } from "@/lib/learning";

// Investor pitch deck. Business figures are marked placeholders: never invent them.
// Numbers from the demo must say "Demo data" on the slide itself.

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

const start = learningSteps[0]!;
const end = learningSteps.at(-1)!;
const unsteady = end.topics.filter((topic) => !topic.steady).map((topic) => topic.topic);

/** Plain SVG at the slide's own size, so it also prints and works in the grid view. */
function LearningChart() {
  const x = (surveys: number) => 70 + (surveys / MAX_SURVEYS) * 830;
  const y = (points: number) => 400 - (points / 15) * 370;
  const line = (key: "before" | "after") => learningSteps.map((s) => `${x(s.surveys)},${y(s[key])}`).join(" ");
  return (
    <svg viewBox="0 0 940 490" className="w-full" role="img" aria-label={`Demo data. Average error falls from ${start.after.toFixed(1)} to ${end.after.toFixed(1)} points as ${MAX_SURVEYS} invented surveys are added, then levels off.`}>
      {[0, 5, 10, 15].map((n) => (
        <g key={n}>
          <line x1={70} x2={900} y1={y(n)} y2={y(n)} stroke="var(--border)" strokeWidth={2} />
          <text x={50} y={y(n) + 8} textAnchor="end" fontSize={24} fill="var(--muted-foreground)">{n}</text>
        </g>
      ))}
      {[0, 20, 40, 60].map((n) => <text key={n} x={x(n)} y={438} textAnchor="middle" fontSize={24} fill="var(--muted-foreground)">{n}</text>)}
      <text x={485} y={482} textAnchor="middle" fontSize={24} fill="var(--muted-foreground)">Invented surveys added</text>
      <polyline points={line("before")} fill="none" stroke="var(--muted-foreground)" strokeWidth={4} strokeDasharray="12 10" />
      <polyline points={line("after")} fill="none" stroke="var(--simulated)" strokeWidth={5} />
      {learningSteps.map((s) => <circle key={s.surveys} cx={x(s.surveys)} cy={y(s.after)} r={8} fill="var(--simulated)" />)}
      <text x={900} y={y(end.before) - 18} textAnchor="end" fontSize={26} fill="var(--foreground)">Without learning: {end.before.toFixed(1)}</text>
      <text x={900} y={y(end.after) + 46} textAnchor="end" fontSize={26} fill="var(--foreground)">With learning: {end.after.toFixed(1)}</text>
    </svg>
  );
}

/** The founder's planned split. Must add up to 100. */
export const useOfFunds = [
  ["Real surveys and a survey expert", 35],
  ["Product: real AI, sign-in, survey tool", 35],
  ["Pilots with campaigns", 15],
  ["Legal, privacy and security", 10],
  ["Reserve", 5],
] as const;

const competitors = [
  ["Grow Progress, Swayable", "Test messages on real people, in about 24 hours", "Every new draft needs more respondents"],
  ["Aaru", "Simulates how groups of people react", "Sells mainly to business, not campaigns"],
  ["Quiller, BattlegroundAI", "Write campaign emails and ads with AI", "Focus on writing, not testing"],
  ["CrowdMind", "Simulate, fix, then check with real people", "Demo only. Real AI and surveys come next"],
] as const;
const edges = [
  ["Accuracy record", "Compare every simulation with a real survey, and publish the misses. That history is hard to copy.", "Mocked up with invented surveys"],
  ["Knows its limits", "Says “No clear effect” instead of guessing, and points to real people.", "Shown in the demo"],
  ["Safeguards", "Sources, named approval and AI disclosure. The same rules for every party.", "Shown, not yet enforced"],
] as const;

export const slides: { title: string; render: (n: number) => ReactNode }[] = [
  {
    title: "CrowdMind",
    render: (n) => (
      <SlideLayout n={n} kicker="Concept · Demo only">
        <div className="flex h-full flex-col justify-center">
          <h1 className="slide-title-lg max-w-[1500px] font-display font-semibold">
            Know what undecided voters <span className="text-primary">need to hear answered.</span>
          </h1>
          <p className="slide-body-lg mt-12 max-w-[1100px] text-muted-foreground">Honest message testing for political campaigns. Write a message, see how simulated groups of undecided voters might react, improve it, then check it with real people.</p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Problem",
    render: (n) => (
      <SlideLayout n={n} kicker="Problem">
        <Title>Campaigns find out too late what voters still wanted to ask.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Slow">Testing a message with real people takes time, so many drafts never get tested.</Card>
          <Card title="Unanswered">Undecided voters have fair questions about cost, detail and proof. Drafts often miss them.</Card>
          <Card title="Disconnected">Polling, message drafting, fact-checking and results sit in separate tools.</Card>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Solution",
    render: (n) => (
      <SlideLayout n={n} kicker="Solution">
        <Title>One loop from draft to <span className="text-primary">real voter feedback.</span></Title>
        <div className="mt-20 flex items-center gap-4">
          {["Write", "Simulate", "Improve", "Approve", "Check", "Learn"].map((s, i, a) => (
            <div key={s} className="flex items-center gap-4">
              <div className="rounded-xl border border-primary/50 bg-card px-7 py-10 text-center">
                <div className="slide-caption font-mono text-primary">0{i + 1}</div>
                <div className="slide-body mt-2 font-display">{s}</div>
              </div>
              {i < a.length - 1 && <span className="slide-subtitle text-primary">→</span>}
            </div>
          ))}
        </div>
        <p className="slide-body mt-16 max-w-[1100px] text-muted-foreground">Simulation narrows down the drafts. Opt-in surveys with real people have the final word, reported by group. Each survey then shows where the simulation was wrong.</p>
      </SlideLayout>
    ),
  },
  {
    title: "How it works",
    render: (n) => (
      <SlideLayout n={n} kicker="How it works">
        <Title>Every finding says where it came from.</Title>
        <div className="mt-16 grid grid-cols-3 gap-10">
          <Card title="Simulated" tone="border-simulated/60">Reactions from fictional personas in broad groups, shown with uncertainty. Never a vote prediction.</Card>
          <Card title="Research" tone="border-research/60">Built only from public polling or consented survey data, with the source shown.</Card>
          <Card title="Actual" tone="border-actual/60">Opt-in survey results, shown by group. No real survey results are connected in this demo.</Card>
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
              <li>See how broad groups might react</li>
              <li>Find the objections and open questions</li>
              <li>Improve the message and test it again</li>
              <li>Every factual claim needs a source</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-caption flex justify-between font-mono text-muted-foreground"><span>DEMO · Message check</span><span className="text-simulated">SIMULATED</span></div>
            {["Reaction by broad group", "Objections and questions", "Source for each claim", "Named human approval"].map((m) => (
              <div key={m} className="slide-body mt-8 border-b border-border pb-4">{m}<span className="slide-caption ml-4 text-muted-foreground">Not run</span></div>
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
          <p className="slide-body-lg mt-12 max-w-[1200px] text-muted-foreground">No voter files, no profiles of real people, no targeting by sensitive traits, no false voting information, no deepfakes. The same rules for every party.</p>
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
              <li>✓ Demo workspace, live crowd, voter chat, heatmap, stress test, accuracy page and survey learning</li>
              <li>✓ Investor deck</li>
              <li><Ph>pilots / LOIs</Ph></li>
              <li><Ph>revenue or waitlist</Ph></li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-kicker font-mono text-primary">Next milestones</div>
            <ul className="slide-body mt-8 space-y-6 text-muted-foreground">
              <li>Real AI, sign-in and verification</li>
              <li>Opt-in surveys to check accuracy</li>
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
        <Title>Others simulate, survey or write. <span className="text-primary">We plan to close the loop.</span></Title>
        <table className="slide-body mt-12 w-full table-fixed text-left">
          <thead className="slide-caption font-mono text-muted-foreground">
            <tr><th className="w-[27%] pb-4 font-normal">Used today</th><th className="w-[37%] pb-4 font-normal">What it does</th><th className="pb-4 font-normal">What it leaves open</th></tr>
          </thead>
          <tbody className="divide-y divide-border align-top">
            {competitors.map(([who, does, open]) => (
              <tr key={who} className={who === "CrowdMind" ? "text-primary" : ""}>
                <th className="py-5 pr-8 font-medium">{who}</th><td className="py-5 pr-8">{does}</td><td className="py-5">{open}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="slide-caption absolute bottom-0 text-muted-foreground">From company websites and Digiday (July 2024), checked December 2026. Not a full market review.</p>
      </SlideLayout>
    ),
  },
  {
    title: "Our edge",
    render: (n) => (
      <SlideLayout n={n} kicker="Our edge">
        <Title>The edge: knowing <span className="text-primary">when AI is wrong.</span></Title>
        <div className="mt-14 grid grid-cols-3 gap-10">
          {edges.map(([title, text, status]) => (
            <Card key={title} title={title}>{text}<div className="slide-caption mt-6 font-mono text-primary">{status}</div></Card>
          ))}
        </div>
        <div className="slide-body mt-14 space-y-6">
          <p>AI answers missed human surveys by about 12 points on average. <span className="text-muted-foreground">Pew Research Center, September 2026</span></p>
          <p>Simulated focus groups can help choose which messages to test, but can't reliably say why voters think as they do. <span className="text-muted-foreground">Yale-led study, Journal of Political Marketing, 2026</span></p>
        </div>
      </SlideLayout>
    ),
  },
  {
    title: "Learning from surveys",
    render: (n) => (
      <SlideLayout n={n} kicker="Our edge, simulated">
        <Title>How the edge <span className="text-primary">would grow.</span></Title>
        <div className="mt-12 grid grid-cols-[1.35fr_1fr] gap-16">
          <div className="rounded-xl border bg-card p-8">
            <div className="slide-caption mb-6 flex justify-between font-mono"><span className="text-muted-foreground">Average error, in points</span><span className="text-simulated">DEMO DATA · SIMULATED</span></div>
            <LearningChart />
          </div>
          <div className="slide-body space-y-9">
            <p><span className="block font-display font-semibold">It corrects itself.</span><span className="text-muted-foreground">Each survey shows how far off the simulation was.</span></p>
            <p><span className="block font-display font-semibold">It admits what it can't fix.</span><span className="text-muted-foreground">{unsteady.join(", ")} stays on “Ask real people”.</span></p>
            <p className="rounded-xl border border-warning/60 bg-warning/10 p-7"><span className="text-warning">Invented surveys, no AI.</span> This shows the idea. It is not CrowdMind's accuracy.</p>
          </div>
        </div>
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
            <div className="slide-body mt-10 text-muted-foreground">Planned use of funds, about 12 months</div>
            <ul className="slide-body mt-6 space-y-5">
              {useOfFunds.map(([label, share]) => (
                <li key={label}>
                  <div className="flex justify-between gap-6"><span>{label}</span><span className="font-mono">{share}%</span></div>
                  <div className="mt-2 h-3 rounded-full bg-muted" aria-hidden="true"><div className="h-full rounded-full bg-primary" style={{ width: `${share}%` }} /></div>
                </li>
              ))}
            </ul>
            <p className="slide-caption mt-8 text-muted-foreground">First step: score real AI on past message tests.</p>
          </div>
        </div>
      </SlideLayout>
    ),
  },
];
