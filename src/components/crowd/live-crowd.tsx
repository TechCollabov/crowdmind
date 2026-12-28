import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import {
  MAX_MESSAGE,
  biggestMover,
  demoCrowdEngine,
  stances,
  type CrowdRun,
  type Persona,
  type Reaction,
} from "@/lib/crowd-engine";
import { crowdExamples } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, Prov } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDemo, useHandOff } from "@/components/demo-state";
import { VoterChat } from "./voter-chat";
import { CrowdField, StanceMark, stanceLabel } from "./crowd-field";

const engine = demoCrowdEngine;
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
const verdicts: Record<CrowdRun["verdict"], string> = {
  "towards-for": "The simulated crowd shifts towards For",
  "towards-against": "The simulated crowd shifts towards Against",
  unclear: "No clear effect",
};

export function LiveCrowd() {
  const { record, message: text, setMessage: setText, handOff } = useDemo();
  const [run, setRun] = useState<CrowdRun | null>(null);
  const [problems, setProblems] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [view, setView] = useState<"before" | "after">("before");
  const [selected, setSelected] = useState<number | null>(null);
  const detail = useRef<HTMLDivElement>(null);
  const crowd = useRef<HTMLDivElement>(null);
  const narrow = () => window.matchMedia("(max-width: 1023px)").matches;
  const reveal = (el: HTMLElement | null, block: ScrollLogicalPosition) => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    requestAnimationFrame(() => el?.scrollIntoView({ block, behavior: still ? "auto" : "smooth" }));
  };

  // Wait until the results are on the page, or it is too short to scroll far enough.
  useEffect(() => {
    if (run) reveal(crowd.current, "start");
  }, [run]);

  const show = async (message: string) => {
    if (busy) return;
    setBusy(true);
    try {
      const result = await engine.run(message);
      if (result.ok) {
        setProblems([]);
        setRun(result.run);
        setView("after");
        record("Ran a message through the simulated crowd", "Live crowd");
      } else {
        setProblems(result.reasons);
        setRun(null);
        setView("before");
      }
    } catch {
      setProblems(["Something went wrong. Try again."]);
    } finally {
      setBusy(false);
    }
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void show(text);
  };
  useHandOff((message) => void show(message));
  const reset = () => {
    setText("");
    setRun(null);
    setProblems([]);
    setView("before");
    setSelected(null);
  };
  const select = (id: number) => {
    setSelected(id);
    if (narrow()) reveal(detail.current, "start");
  };

  const persona = engine.personas.find((p) => p.id === selected);
  const mover = run && biggestMover(run);
  const reaction = run?.reactions.find((r) => r.id === selected);

  return (
    <>
      <PageHeader
        title="Live crowd"
        sub="Write a message and see how 200 fictional undecided voters might react. For and Against mean their view of what the message proposes, not how anyone will vote."
      />
      <Panel title="Your message" className="mb-4" right={<Pill>Demo data</Pill>}>
        <form onSubmit={submit}>
          <Label htmlFor="crowd-message" className="sr-only">
            Campaign message
          </Label>
          <Textarea
            id="crowd-message"
            value={text}
            maxLength={MAX_MESSAGE}
            onChange={(e) => setText(e.target.value)}
            placeholder="Say what you would do, what it costs and where people can check it"
            className="field-sizing-content min-h-24 text-base"
            aria-describedby="crowd-hint"
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Try an example:</span>
            {crowdExamples.map((ex) => (
              <Button
                key={ex.label}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setText(ex.text)}
              >
                {ex.label}
              </Button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button type="submit" disabled={busy || !text.trim()}>
              Show the reaction
            </Button>
            {(run || text || problems.length > 0) && (
              <Button type="button" variant="ghost" onClick={reset}>
                Start again
              </Button>
            )}
          </div>
          <p id="crowd-hint" className="mt-3 text-xs text-muted-foreground">
            This demo matches simple text patterns. No AI is connected and it does not understand
            meaning. Don't enter private or personal data.
          </p>
        </form>
        {problems.length > 0 && (
          <div
            role="alert"
            className="mt-4 rounded-md border border-warning/50 bg-warning/10 p-3 text-sm"
          >
            <p className="font-medium text-warning">This message wasn't run</p>
            <ul className="mt-1 list-disc pl-5">
              {problems.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        )}
      </Panel>

      <div className="grid items-start gap-4 lg:grid-cols-3">
        <div ref={crowd} className="scroll-mt-20 space-y-4 md:scroll-mt-4 lg:col-span-2">
          <Panel title="The crowd" right={<Prov kind="simulated" />}>
            {run && (
              <div className="mb-3">
                <p className="font-display text-lg">{verdicts[run.verdict]}</p>
                <p className="mt-1 flex flex-wrap gap-x-4 text-sm">
                  <span className="flex items-center gap-1">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                    {run.gained} moved closer to For
                  </span>
                  <span className="flex items-center gap-1">
                    <ArrowDownRight className="size-4" aria-hidden="true" />
                    {run.lost} moved closer to Against
                  </span>
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {mover && (
                    <Button size="sm" onClick={() => select(mover.id)}>
                      Meet someone who moved
                    </Button>
                  )}
                  <Button asChild size="sm" variant="secondary">
                    <Link to="/app/stress-test" onClick={() => handOff(run.message)}>
                      Stress test this message
                    </Link>
                  </Button>
                  <Button asChild size="sm" variant="outline">
                    <Link to="/app/performance">Compare with survey results</Link>
                  </Button>
                </div>
              </div>
            )}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="text-sm text-muted-foreground">
                {run
                  ? "Select anyone to see why and ask them questions."
                  : "Where everyone starts. Select anyone to meet them."}
              </p>
              {run && (
                <div role="group" aria-label="Show the crowd" className="flex gap-1">
                  {(["before", "after"] as const).map((v) => (
                    <Button
                      key={v}
                      size="sm"
                      variant={view === v ? "default" : "outline"}
                      aria-pressed={view === v}
                      onClick={() => setView(v)}
                    >
                      {v === "before" ? "Before" : "After"}
                    </Button>
                  ))}
                </div>
              )}
            </div>
            <CrowdField
              personas={engine.personas}
              reactions={run?.reactions ?? null}
              view={view}
              selected={selected}
              onSelect={select}
            />
            {run && (
              <p className="mt-3 flex items-center gap-1 text-xs text-muted-foreground">
                <StanceMark stance="unsure" moved className="size-5" /> A ring marks someone who
                changed position.
              </p>
            )}
          </Panel>
          <div aria-live="polite">{run && <Results run={run} />}</div>
        </div>
        <div ref={detail} className="scroll-mt-20 scroll-mb-4 space-y-4">
          <div aria-live="polite">
            <PersonaPanel persona={persona} reaction={reaction} />
          </div>
          {run && persona && reaction && (
            <VoterChat
              key={`${persona.id}-${run.message}`}
              persona={persona}
              reaction={reaction}
              run={run}
            />
          )}
          {run && persona && (
            // On small screens the crowd's own buttons are far above this point.
            <Button asChild variant="secondary" className="w-full lg:hidden">
              <Link to="/app/stress-test" onClick={() => handOff(run.message)}>
                Stress test this message
              </Link>
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

function PersonaPanel({
  persona: p,
  reaction: r,
}: {
  persona: Persona | undefined;
  reaction: Reaction | undefined;
}) {
  if (!p)
    return (
      <Panel title="Meet a persona">
        <p className="text-sm text-muted-foreground">
          Select a shape in the crowd. Everyone here is fictional, and nobody is based on a real
          person.
        </p>
      </Panel>
    );
  const facts = [
    ["Age", p.age],
    ["Work", p.job],
    ["Area", p.area],
    ["State", p.state],
    ["Top issue", p.issueLabel],
    ["Leaning", p.leaning],
    ["Why undecided", p.reason],
  ];
  return (
    <Panel title={`Persona ${p.id} · ${p.type}`} right={<Prov kind="simulated" />}>
      {r ? (
        <div className="mb-4 space-y-3 border-b pb-4">
          <p className="flex flex-wrap items-center gap-1 text-sm">
            <StanceMark stance={r.before} className="size-5" />
            {stanceLabel[r.before]}
            {r.before === r.after ? (
              <span className="text-muted-foreground">· no change</span>
            ) : (
              <>
                <span aria-hidden="true">→</span>
                <span className="sr-only">to</span>
                <StanceMark stance={r.after} className="size-5" />
                {stanceLabel[r.after]}
              </>
            )}
          </p>
          <dl className="space-y-3 text-sm">
            {[
              ["Reaction", r.reaction],
              ["Objection", r.objection],
              ["Question", r.question],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted-foreground">{k}</dt>
                <dd className="mt-0.5">{v}</dd>
              </div>
            ))}
            <div>
              <dt className="text-xs text-muted-foreground">Trust in this message</dt>
              <dd className="mt-0.5">{r.trust}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <p className="mb-4 border-b pb-4 text-sm text-muted-foreground">
          Run a message to see how they react and ask them about it.
        </p>
      )}
      <dl className="grid grid-cols-2 gap-3 text-sm">
        {facts.map(([k, v]) => (
          <div key={k} className="last:col-span-2">
            <dt className="text-xs text-muted-foreground">{k}</dt>
            <dd className="mt-0.5">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-xs text-muted-foreground">Fictional persona with scripted answers.</p>
    </Panel>
  );
}

function Results({ run }: { run: CrowdRun }) {
  return (
    <Panel
      title="Before and after"
      right={
        <span className="flex gap-2">
          <Pill>Demo data</Pill>
          <Prov kind="simulated" />
        </span>
      }
    >
      <p className="text-xs text-muted-foreground">Message tested</p>
      <blockquote className="mt-1 break-words border-l-2 pl-3 text-sm">{run.message}</blockquote>
      <p className="mt-4 text-sm font-medium">{verdicts[run.verdict]}</p>
      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="grid grid-cols-2 content-start gap-3">
          <div className="rounded-md border bg-surface p-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowUpRight className="size-4" aria-hidden="true" />
              People gained
            </div>
            <div className="mt-1 font-mono text-2xl">{run.gained}</div>
            <div className="mt-1 text-xs text-muted-foreground">moved closer to For</div>
          </div>
          <div className="rounded-md border bg-surface p-3">
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <ArrowDownRight className="size-4" aria-hidden="true" />
              People lost
            </div>
            <div className="mt-1 font-mono text-2xl">{run.lost}</div>
            <div className="mt-1 text-xs text-muted-foreground">moved closer to Against</div>
          </div>
          <p className="col-span-2 text-xs text-muted-foreground">
            Topic recognised: {run.topic ?? "none"}
          </p>
        </div>
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Simulated people in each position, out of 200</caption>
          <thead className="text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="pb-2 font-normal">
                Out of 200
              </th>
              <th scope="col" className="pb-2 text-right font-normal">
                Before
              </th>
              <th scope="col" className="pb-2 text-right font-normal">
                After
              </th>
              <th scope="col" className="pb-2 text-right font-normal">
                Change
              </th>
              <th scope="col" className="pb-2 text-right font-normal">
                Range
              </th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {stances.map((s) => (
              <tr key={s}>
                <th scope="row" className="py-2 font-normal">
                  <span className="flex items-center gap-1">
                    <StanceMark stance={s} className="size-5" />
                    {stanceLabel[s]}
                  </span>
                </th>
                <td className="text-right font-mono">{run.before[s]}</td>
                <td className="text-right font-mono">{run.after[s]}</td>
                <td className="text-right font-mono">{signed(run.after[s] - run.before[s])}</td>
                <td className="whitespace-nowrap text-right font-mono">
                  {run.range[s][0]}–{run.range[s][1]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-6 text-sm font-medium">Three swing states</h3>
      <dl className="mt-2 grid gap-3 sm:grid-cols-3">
        {run.groups.state.map((g) => (
          <div key={g.label} className="rounded-md border bg-surface p-3">
            <dt className="text-xs text-muted-foreground">
              {g.label} · {g.size} people
            </dt>
            <dd className="mt-1">
              <span className="font-mono text-lg">{signed(g.shift)}</span>
              <span className="ml-1 text-xs text-muted-foreground">per 100</span>
              <span className="block text-xs text-muted-foreground">
                {g.verdict === "unclear" ? "No clear effect, " : "Range "}
                {signed(g.range[0])} to {signed(g.range[1])}
              </span>
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-muted-foreground">
        A plus means closer to For. This demo has no state data and treats all three the same, so
        any difference between them is chance.
      </p>
      {run.notes.length > 0 && (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-warning">
          {run.notes.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-muted-foreground">
        The range covers the middle 90% of 200 reruns with added noise. It shows how unsteady this
        demo is, not a margin of error for real people. This does not predict votes. Check any
        message with real people in opt-in surveys.
      </p>
    </Panel>
  );
}
