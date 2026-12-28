import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Prov } from "@/components/kit";
import { loop, tools } from "@/lib/product";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CrowdMind — Honest message testing for political campaigns" },
      { name: "description", content: "Write a campaign message, see how simulated groups of undecided voters might react, improve it, then check it with real people." },
      { property: "og:title", content: "CrowdMind — Know what undecided voters need answered" },
      { property: "og:description", content: "Write a campaign message, see how simulated groups of undecided voters might react, improve it, then check it with real people." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen grid-bg">
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded bg-primary font-mono text-xs font-bold text-primary-foreground">CM</span>
          <span className="font-display font-semibold">CrowdMind</span>
        </div>
        <div className="flex gap-2"><Button asChild size="sm" variant="ghost"><Link to="/pitch" search={{ slide: 1 }}>Pitch deck</Link></Button><Button asChild size="sm" variant="secondary"><Link to="/app">Open workspace</Link></Button></div>
      </header>
      <section className="mx-auto max-w-6xl px-6 pt-20 pb-16">
        <div className="flex flex-wrap items-center gap-2"><Prov kind="simulated" /><span className="text-sm text-muted-foreground">Working demo with fictional data</span></div>
        <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] md:text-7xl">
          Know what undecided voters <span className="text-primary">need to hear answered.</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          Write a message. See how simulated groups of undecided voters might react. Improve it, then check it with real people in opt-in surveys.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="glow"><Link to="/app/crowd">Try the live crowd</Link></Button>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-px overflow-hidden rounded-lg border bg-border px-0 sm:grid-cols-2 lg:grid-cols-3 mb-24">
        {loop.map((s, i) => (
          <Link key={s.step} to={s.to} className="bg-card p-6 hover:bg-secondary">
            <div className="font-mono text-xs text-primary">0{i + 1}</div>
            <div className="mt-3 font-display text-lg">{s.step}</div>
            <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
          </Link>
        ))}
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-2xl font-semibold">One honest message, used everywhere</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">Six more tools, all mock-ups with demo data.</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <Link key={t.name} to={t.to} className="rounded-lg border bg-card p-5 hover:border-primary">
              <div className="font-display text-lg">{t.name}</div>
              <p className="mt-2 text-sm text-muted-foreground">{t.text}</p>
            </Link>
          ))}
        </div>
        <Button asChild variant="secondary" className="mt-6"><Link to="/app/plans">See plans and who it's for</Link></Button>
      </section>
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="text-2xl font-semibold">What we refuse to do</h2>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          No profiles of real people, voter files, targeting by sensitive traits, false voting information or deepfakes. The same rules apply to every party and viewpoint.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
          This is a demo. All data is fictional, no AI or surveys are connected yet, and CrowdMind never claims to predict votes.
        </p>
        <Button asChild variant="secondary" className="mt-6"><Link to="/app/trust">Read our limits</Link></Button>
      </section>
    </div>
  );
}
