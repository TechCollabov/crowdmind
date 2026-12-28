import type { ReactNode } from "react";
import { advocacyGroups, advocacyMarket, campaigns, electionMoney, goal, prices, sam, som, tam } from "@/lib/market";
import { MAX_SURVEYS, learningSteps } from "@/lib/learning";

// Investor pitch deck. This page is public. Never invent business figures.
// Numbers from the demo must say "Demo data" on the slide itself.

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

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;
const millions = (n: number) => `$${(n / 1e6).toFixed(n < 1e7 ? 1 : 0)}M`;
const market = [
  ["TAM", `$${(tam / 1e9).toFixed(1)}B`, "The most that US elections are likely to spend on research", `Up to 10% of the $${Math.round(electionMoney / 1e9)} billion behind all 2024 federal and state races`],
  ["SAM", millions(sam), "Contested campaigns and parties, at our prices", `About ${(Math.round((campaigns.stateLegislature + campaigns.larger) / 100) * 100).toLocaleString("en-US")} campaigns, plus ${campaigns.parties} state and national party groups`],
  ["SOM", millions(som), "Our goal for the 2028 cycle", `${goal.stateLegislature} state legislative and ${goal.larger} larger campaigns. A goal, not a forecast`],
] as const;
const advocacyCount = Object.values(advocacyGroups).reduce((sum, n) => sum + n, 0);
const plans = [
  ["Local", prices.local, "State legislature and local races", "Crowd test, stress test, rewrites and source checks"],
  ["Campaign", prices.campaign, "Congress and statewide races", "More tests, a bigger team and named approval"],
  ["Team", prices.team, "Parties and agencies", "Up to 20 local campaigns in one place"],
] as const;

const competitors = [
  ["Grow Progress, Swayable", "Test messages on real people, in about 24 hours", "Every new draft needs more respondents"],
  ["Quorum, HyperPulse", "Simulate voters for campaigns, from about $500 a month", "We found no published accuracy results"],
  ["Quiller, BattlegroundAI", "Write campaign emails and ads with AI", "Focus on writing, not testing"],
  ["CrowdMind", "Simulate, fix, then check with real people", "Demo only. Real AI and surveys come next"],
] as const;
const edges = [
  ["Accuracy record", "Compare simulations with real surveys, and publish every miss where anyone can check it.", "Mocked up with invented surveys"],
  ["Knows its limits", "Says “No clear effect” instead of guessing, and points to real people.", "Shown in the demo"],
  ["Safeguards", "No voter files or profiles of real people. Sources, named approval, one set of rules.", "Shown, not yet enforced"],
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
    title: "Beyond the message test",
    render: (n) => (
      <SlideLayout n={n} kicker="Product">
        <Title>One honest message, <span className="text-primary">used everywhere.</span></Title>
        <div className="mt-14 grid grid-cols-3 gap-8">
          <Card title="Opt-in survey">Ask people who chose to take part. Small groups stay hidden.</Card>
          <Card title="Ask the manifesto">Answers with a page number, or says it doesn't know.</Card>
          <Card title="Listening">What people ask about, by topic and never by person.</Card>
          <Card title="Volunteer tools">Conversation guides and shifts. No notes on who said what.</Card>
          <Card title="No-ads mode">Leaflet, email and town hall drafts for small budgets.</Card>
          <Card title="Roles and sign-in">Writers write. Only a named approver can approve.</Card>
        </div>
        <p className="slide-body mt-8 text-muted-foreground">All six are mock-ups with demo data. No AI, real accounts or real surveys behind them yet.</p>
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
        <p className="slide-body mt-14 text-muted-foreground">Proposed safeguards, not implemented controls. Sign-in and verification are mock-ups, and nothing is really exported.</p>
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
        <Title>Start with campaigns <span className="text-primary">that can't afford a pollster.</span></Title>
        <div className="mt-12 grid grid-cols-3 gap-10">
          {market.map(([name, value, what, how]) => (
            <div key={name} className="rounded-xl border bg-card p-9">
              <div className="slide-kicker font-mono text-primary">{name}</div>
              <div className="slide-title mt-5 font-display font-semibold">{value}</div>
              <div className="slide-body mt-5">{what}</div>
              <div className="slide-caption mt-4 text-muted-foreground">{how}</div>
            </div>
          ))}
        </div>
        <p className="slide-body mt-8"><span className="text-primary">Later:</span> about {(Math.round(advocacyCount / 100) * 100).toLocaleString("en-US")} advocacy groups that work all year, about {millions(advocacyMarket)} more. Not counted above.</p>
        <p className="slide-caption absolute bottom-0 text-muted-foreground">Our estimates, US only, per two-year cycle, at proposed prices. TAM uses a presidential cycle. Sources: NBC (2026), OpenSecrets projection (2024), Ballotpedia (Oct 2026), IRS (Dec 2026). Research share: a pollster's rule of thumb, The Campaign Workshop (2020).</p>
      </SlideLayout>
    ),
  },
  {
    title: "Business model",
    render: (n) => (
      <SlideLayout n={n} kicker="Business model">
        <Title>A subscription, plus <span className="text-primary">real surveys.</span></Title>
        <div className="mt-12 grid grid-cols-3 gap-10">
          {plans.map(([name, price, who, what]) => (
            <Card key={name} title={name}>
              <div className="slide-subtitle font-mono text-foreground">{usd(price)}<span className="slide-body text-muted-foreground"> / month</span></div>
              <p className="mt-5 text-foreground">{who}</p>
              <p className="mt-3">{what}</p>
            </Card>
          ))}
        </div>
        <p className="slide-body mt-10"><span className="text-primary">Real-people check: from {usd(prices.surveyCheck)}</span> for two messages and about 800 people. A traditional state legislative poll costs $15,000 to $20,000.</p>
        <p className="slide-caption absolute bottom-0 text-muted-foreground">Proposed prices, not yet tested with customers. The same for every party. Poll price: The Campaign Workshop (2020).</p>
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
              <li>✓ Mock-ups of sign-in, surveys, manifesto chatbot, listening, volunteer tools and no-ads mode</li>
              <li>✓ Investor deck</li>
              <li className="text-muted-foreground">Not yet: pilots, revenue or real AI</li>
            </ul>
          </div>
          <div className="rounded-xl border bg-card p-10">
            <div className="slide-kicker font-mono text-primary">Next milestones</div>
            <ul className="slide-body mt-8 space-y-6 text-muted-foreground">
              <li>Talk to five campaigns, from more than one party</li>
              <li>Score real AI on past message tests</li>
              <li>Build real sign-in and campaign verification</li>
              <li>Run opt-in surveys and publish the misses</li>
              <li>Start the first paid pilots</li>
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
        <Title>Others simulate, survey or write. <span className="text-primary">We plan to do it in the open.</span></Title>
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
    title: "Team and plan",
    render: (n) => (
      <SlideLayout n={n} kicker="Team and plan">
        <div className="grid h-full grid-cols-2 gap-16">
          <div>
            <Title>Team</Title>
            <div className="slide-body mt-12"><p className="font-display">Subrahmanya</p><p className="mt-4 text-muted-foreground">Solo founder</p></div>
            <div className="slide-kicker mt-16 font-mono text-primary">First help to bring in</div>
            <ul className="slide-body mt-6 space-y-5 text-muted-foreground">
              <li>A survey expert, to check the results</li>
              <li>Help building the real product</li>
              <li>Legal and privacy advice</li>
            </ul>
          </div>
          <div className="rounded-xl border border-primary/60 bg-card p-12">
            <div className="slide-kicker font-mono text-primary">Planned use of funds</div>
            <div className="slide-body mt-6 text-muted-foreground">About 12 months of work</div>
            <ul className="slide-body mt-10 space-y-7">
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
