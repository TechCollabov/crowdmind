import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { CircleAlert, FileSearch } from "lucide-react";
import { MAX_MESSAGE, demoCrowdEngine, type GroupShift } from "@/lib/crowd-engine";
import { demoStressTester, fillRewrite, type Rewrite, type StressTest } from "@/lib/stress-test";
import { crowdExamples, rewriteGaps, type GapKey } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, Prov } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDemo, useHandOff } from "@/components/demo-state";

type Outcome = { test: StressTest; crowd: GroupShift };
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
const unsourced = (t: StressTest) => t.claims.filter((c) => !c.sourced).length;

export function StressTestPage() {
  const { record, message, setMessage } = useDemo();
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [previous, setPrevious] = useState<Outcome | null>(null);
  const [problems, setProblems] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const output = useRef<HTMLDivElement>(null);

  // Wait until the results are on the page, or it is too short to scroll far enough.
  useEffect(() => {
    if (!outcome) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    output.current?.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" });
  }, [outcome]);

  const run = async (text: string, before: Outcome | null) => {
    if (busy) return;
    setBusy(true);
    try {
      const [result, crowd] = await Promise.all([
        demoStressTester.run(text),
        demoCrowdEngine.run(text),
      ]);
      if (result.ok && crowd.ok) {
        setProblems([]);
        setPrevious(before);
        setOutcome({ test: result.test, crowd: crowd.run.overall });
        record(before ? "Stress tested a rewrite" : "Stress tested a message", "Stress test");
      } else {
        setProblems(!result.ok ? result.reasons : !crowd.ok ? crowd.reasons : []);
        // A rewrite that can't run leaves the original results in place to edit.
        if (!before) setOutcome(null);
      }
    } catch {
      setProblems(["Something went wrong. Try again."]);
    } finally {
      setBusy(false);
    }
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void run(message, null);
  };
  useHandOff((text) => void run(text, null));
  const testRewrite = (text: string) => {
    setMessage(text);
    void run(text, outcome);
  };
  const alert = problems.length > 0 && (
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
  );

  return (
    <>
      <PageHeader
        title="Opponent stress test"
        sub="See the strongest fair criticisms of your message before an opponent makes them. Then fix it and test it again."
      />
      <Panel title="Your message" className="mb-4" right={<Pill>Demo data</Pill>}>
        <form onSubmit={submit}>
          <Label htmlFor="stress-message" className="sr-only">
            Campaign message
          </Label>
          <Textarea
            id="stress-message"
            value={message}
            maxLength={MAX_MESSAGE}
            className="field-sizing-content min-h-24 text-base"
            placeholder="Write the message you want to test"
            onChange={(e) => setMessage(e.target.value)}
          />
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Try an example:</span>
            {crowdExamples.map((ex) => (
              <Button
                key={ex.label}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setMessage(ex.text)}
              >
                {ex.label}
              </Button>
            ))}
          </div>
          <Button type="submit" className="mt-4" disabled={busy || !message.trim()}>
            Stress test it
          </Button>
          <p className="mt-3 text-xs text-muted-foreground">
            This demo matches simple text patterns. No AI is connected and nothing is fact-checked.
            Don't enter private or personal data.
          </p>
        </form>
        {!outcome && alert}
      </Panel>

      <div ref={output} className="scroll-mt-20 space-y-4 md:scroll-mt-4">
        {outcome && (
          <>
            <div aria-live="polite" className="space-y-4">
              {previous && <Comparison before={previous} after={outcome} />}
              <div className="grid items-start gap-4 lg:grid-cols-2">
                <Criticisms test={outcome.test} />
                <Claims test={outcome.test} />
              </div>
            </div>
            <RewritePanel
              key={outcome.test.message}
              test={outcome.test}
              busy={busy}
              compared={previous !== null}
              onTest={testRewrite}
            />
            {alert}
          </>
        )}
      </div>
    </>
  );
}

function ToLiveCrowd({ message }: { message: string }) {
  const { handOff } = useDemo();
  return (
    <Button asChild className="mt-4">
      <Link to="/app/crowd" onClick={() => handOff(message)}>
        Show it to the live crowd
      </Link>
    </Button>
  );
}

function Criticisms({ test }: { test: StressTest }) {
  return (
    <Panel title="What a fair opponent could say" right={<Prov kind="simulated" />}>
      <ol className="divide-y">
        {test.criticisms.map((c, i) => (
          <li key={c.key} className="py-4 first:pt-0 last:pb-0">
            <h3 className="text-sm font-medium">
              {i + 1}. {c.title}
            </h3>
            <p className="mt-1">{c.line}</p>
            {c.because.length > 0 && (
              <p className="mt-1 text-xs text-muted-foreground">
                Because you wrote: {c.because.map((b) => `"${b}"`).join(", ")}
              </p>
            )}
            <p className="mt-2 text-sm text-muted-foreground">
              <span className="font-medium text-foreground">Fix:</span> {c.fix}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-4 text-xs text-muted-foreground">
        Strongest first. Scripted demo lines, not quotes from anyone.
      </p>
    </Panel>
  );
}

function Claims({ test }: { test: StressTest }) {
  return (
    <Panel title="Claims to check" right={<Prov kind="simulated" />}>
      {test.claims.length === 0 ? (
        <p className="text-sm">
          No factual claims were spotted. This check can miss them, so read the message yourself
          too.
        </p>
      ) : (
        <ul className="divide-y">
          {test.claims.map((c, i) => (
            <li key={i} className="flex gap-3 py-3 first:pt-0 last:pb-0">
              {c.sourced ? (
                <FileSearch
                  className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              ) : (
                <CircleAlert className="mt-0.5 size-4 shrink-0 text-warning" aria-hidden="true" />
              )}
              <div className="min-w-0 text-sm">
                <p className={c.sourced ? "text-muted-foreground" : "font-medium text-warning"}>
                  {c.sourced ? "Source named, not checked" : "No source"}
                </p>
                <p className="mt-0.5 break-words">{c.text}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-muted-foreground">
        A named source doesn't prove a claim. A person must check that it says what the message
        says.
      </p>
    </Panel>
  );
}

function RewritePanel({
  test,
  busy,
  compared,
  onTest,
}: {
  test: StressTest;
  busy: boolean;
  /** True when the comparison above already links to the live crowd. */
  compared: boolean;
  onTest: (text: string) => void;
}) {
  const [values, setValues] = useState<Partial<Record<GapKey, string>>>({});
  const { rewrite } = test;
  if (!rewrite)
    return (
      <Panel title="Suggested rewrite" right={<Prov kind="simulated" />}>
        <p className="text-sm">
          This message already covers the plan, cost, trade-off and source. Use the criticisms above
          to prepare your answers.
        </p>
        {!compared && <ToLiveCrowd message={test.message} />}
      </Panel>
    );
  const missing = rewrite.gaps.filter((g) => !values[g]?.trim()).length;
  const text = fillRewrite(rewrite, values);
  const tooLong = text.length > MAX_MESSAGE;
  const isExample = crowdExamples.some((e) => e.text === test.message);
  return (
    <Panel title="Suggested rewrite" right={<Prov kind="simulated" />}>
      <p className="text-sm text-muted-foreground">
        The demo keeps what works, takes out what doesn't and leaves gaps for facts only you can
        give. It never makes up facts.
      </p>
      <div className="mt-4 grid gap-6 lg:grid-cols-2">
        <div>
          {rewrite.gaps.length > 0 && (
            <div className="space-y-3">
              {rewrite.gaps.map((g) => (
                <div key={g}>
                  <Label htmlFor={`gap-${g}`}>{rewriteGaps[g].label}</Label>
                  <Input
                    id={`gap-${g}`}
                    className="mt-1.5 text-base"
                    maxLength={160}
                    autoComplete="off"
                    placeholder={`For example: ${rewriteGaps[g].hint}`}
                    value={values[g] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [g]: e.target.value }))}
                  />
                </div>
              ))}
            </div>
          )}
          {isExample && rewrite.gaps.length > 0 && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              className="mt-3"
              onClick={() =>
                setValues(Object.fromEntries(rewrite.gaps.map((g) => [g, rewriteGaps[g].demo])))
              }
            >
              Fill with fictional details
            </Button>
          )}
        </div>
        <div>
          <h3 className="text-sm font-medium">Your new message</h3>
          <blockquote className="mt-2 break-words rounded-md border bg-surface p-3">
            <RewriteText rewrite={rewrite} values={values} />
          </blockquote>
          {rewrite.removed.length > 0 && (
            <div className="mt-3 text-sm text-muted-foreground">
              <p>Taken out:</p>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                {rewrite.removed.map((r, i) => (
                  <li key={i} className="break-words">
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <Button
            className="mt-4"
            disabled={busy || missing > 0 || tooLong}
            onClick={() => onTest(text)}
          >
            Test this rewrite
          </Button>
          <p role="status" className="mt-2 text-xs text-muted-foreground">
            {tooLong
              ? `Shorten it to under ${MAX_MESSAGE} characters.`
              : missing > 0
                ? `${missing} ${missing === 1 ? "gap" : "gaps"} left to fill.`
                : "Ready to test."}
          </p>
        </div>
      </div>
    </Panel>
  );
}

function RewriteText({
  rewrite,
  values,
}: {
  rewrite: Rewrite;
  values: Partial<Record<GapKey, string>>;
}) {
  return rewrite.parts.map((p, i) => {
    if (!("gap" in p)) return <span key={i}>{p.text} </span>;
    const value = values[p.gap]?.trim().replace(/[.,;\s]+$/, "");
    return (
      <span key={i}>
        {p.before}
        {value ? (
          <span className="text-primary">{value}</span>
        ) : (
          <span className="rounded border border-dashed border-warning/70 px-1 text-warning">
            {p.gap === "tradeoff" ? "trade-off" : p.gap}
          </span>
        )}
        {p.after}{" "}
      </span>
    );
  });
}

function Comparison({ before, after }: { before: Outcome; after: Outcome }) {
  const shift = (g: GroupShift) => (g.verdict === "unclear" ? "No clear effect" : signed(g.shift));
  const range = (g: GroupShift) => `${signed(g.range[0])} to ${signed(g.range[1])}`;
  return (
    <Panel title="Before and after the rewrite" right={<Prov kind="simulated" />}>
      <table className="w-full text-left text-sm">
        <thead className="text-xs text-muted-foreground">
          <tr>
            <th scope="col" className="pb-2 font-normal">
              <span className="sr-only">Measure</span>
            </th>
            <th scope="col" className="pb-2 pl-3 font-normal">
              Before
            </th>
            <th scope="col" className="pb-2 pl-3 font-normal">
              After
            </th>
          </tr>
        </thead>
        <tbody className="divide-y">
          <tr>
            <th scope="row" className="py-2 font-normal">
              Claims with no source
            </th>
            <td className="pl-3 font-mono">{unsourced(before.test)}</td>
            <td className="pl-3 font-mono">{unsourced(after.test)}</td>
          </tr>
          <tr>
            <th scope="row" className="py-2 font-normal">
              Simulated crowd shift per 100
            </th>
            {[before, after].map((o, i) => (
              <td key={i} className="py-2 pl-3">
                <span className="font-mono">{shift(o.crowd)}</span>
                <span className="block whitespace-nowrap text-xs text-muted-foreground">
                  {range(o.crowd)}
                </span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <p className="mt-3 text-xs text-muted-foreground">
        Demo data. A plus means the fictional crowd moved towards For, a minus towards Against. The
        smaller line is the range across 200 reruns. This does not predict votes.
      </p>
      <ToLiveCrowd message={after.test.message} />
    </Panel>
  );
}
