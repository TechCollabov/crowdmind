import { Link } from "@tanstack/react-router";
import { prices } from "@/lib/market";
import { audiences, plans } from "@/lib/product";
import { PageHeader, Panel, Pill } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { useDemo } from "@/components/demo-state";
import { DemoNote } from "./shared";

const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

export function Plans() {
  const { handOff } = useDemo();
  return (
    <>
      <PageHeader
        title="Plans and who it's for"
        sub="The same plans, prices and rules for every party and viewpoint."
      />
      <DemoNote>These prices are proposed and not yet tested with customers. Nothing is for sale here.</DemoNote>
      <div className="grid gap-4 md:grid-cols-3">
        {plans.map((p) => (
          <Panel key={p.name} title={p.name} right={<Pill>Proposed</Pill>}>
            <p className="font-mono text-2xl">
              {usd(p.price)}
              <span className="font-sans text-sm text-muted-foreground"> / month</span>
            </p>
            <p className="mt-3 text-sm">{p.who}</p>
            <p className="mt-1 text-sm text-muted-foreground">{p.what}</p>
          </Panel>
        ))}
      </div>
      <p className="mt-4 rounded-lg border bg-card p-4 text-sm">
        <span className="font-medium">Check with real people: from {usd(prices.surveyCheck)}</span>{" "}
        <span className="text-muted-foreground">for two messages and about 800 people.</span>
      </p>
      <h2 className="mt-8 text-lg font-semibold">Who it's for</h2>
      <p className="mt-1 text-sm text-muted-foreground">
        We start with campaigns. Try a fictional message from each kind of group.
      </p>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {audiences.map((a) => (
          <Panel key={a.name} title={a.name} right={<Pill>{a.when}</Pill>}>
            <p className="text-sm text-muted-foreground">{a.why}</p>
            <blockquote className="mt-3 border-l-2 pl-3 text-sm">{a.example}</blockquote>
            <Button asChild size="sm" variant="outline" className="mt-4">
              <Link
                to="/app/crowd"
                aria-label={`Test the example for ${a.name}`}
                onClick={() => handOff(a.example)}
              >
                Test this message
              </Link>
            </Button>
          </Panel>
        ))}
      </div>
    </>
  );
}
