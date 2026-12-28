import { useRef, useState, type FormEvent } from "react";
import { ArrowDown, ArrowUp, Plus, X } from "lucide-react";
import {
  MAX_MESSAGE,
  demoCrowdEngine as engine,
  type CrowdResult,
  type GroupBy,
  type GroupShift,
} from "@/lib/crowd-engine";
import { crowdExamples } from "@/lib/sample-data";
import { PageHeader, Panel, Pill, Prov } from "@/components/kit";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useDemo } from "@/components/demo-state";

const MAX_MESSAGES = 5;
const groupings: { key: GroupBy; label: string }[] = [
  { key: "type", label: "Voter type" },
  { key: "age", label: "Age" },
  { key: "area", label: "Area" },
  { key: "state", label: "Swing state" },
];
type Draft = { id: number; text: string };
type Row = { id: number; number: number; result: CrowdResult };

const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : "0");
const rangeText = (g: GroupShift) => `${signed(g.range[0])} to ${signed(g.range[1])}`;

/** Colour depth follows the size of the shift. Unclear results stay neutral whatever their size. */
function cellColor(g: GroupShift) {
  if (g.verdict === "unclear") return undefined;
  const depth = 14 + Math.min(1, Math.abs(g.shift) / 60) * 36;
  const pole = g.verdict === "towards-for" ? "--stance-for" : "--stance-against";
  return `color-mix(in oklab, var(${pole}) ${depth}%, var(--surface))`;
}

function Shift({ group: g }: { group: GroupShift }) {
  if (g.verdict === "unclear")
    return (
      <>
        <span className="block text-sm text-muted-foreground">No clear effect</span>
        <span className="mt-0.5 block text-xs text-muted-foreground">{rangeText(g)}</span>
      </>
    );
  const up = g.verdict === "towards-for";
  const Arrow = up ? ArrowUp : ArrowDown;
  return (
    <>
      <span className="flex items-center gap-1 font-mono text-lg">
        <Arrow className="size-4" aria-hidden="true" />
        {signed(g.shift)}
        <span className="sr-only">{up ? "towards For" : "towards Against"}</span>
      </span>
      <span className="mt-0.5 block text-xs">{rangeText(g)}</span>
    </>
  );
}

export function MessageHeatmap() {
  const { record } = useDemo();
  const [drafts, setDrafts] = useState<Draft[]>(() =>
    crowdExamples.map((e, i) => ({ id: i + 1, text: e.text })),
  );
  const nextId = useRef(crowdExamples.length + 1);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [by, setBy] = useState<GroupBy>("type");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const output = useRef<HTMLDivElement>(null);

  // Editing clears the results, so the heatmap always matches the messages above it.
  const edit = (next: Draft[]) => {
    setDrafts(next);
    setRows(null);
    setFailed(false);
  };
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setFailed(false);
    try {
      const results = await Promise.all(
        drafts.map(async (d, i) => ({
          id: d.id,
          number: i + 1,
          result: await engine.run(d.text),
        })),
      );
      setRows(results);
      record(`Compared ${results.length} messages across simulated groups`, "Message heatmap");
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      requestAnimationFrame(() =>
        output.current?.scrollIntoView({ block: "start", behavior: still ? "auto" : "smooth" }),
      );
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  const blocked = rows?.flatMap((r) => (r.result.ok ? [] : [{ ...r, reasons: r.result.reasons }]));
  const ran = rows?.flatMap((r) => (r.result.ok ? [{ ...r, run: r.result.run }] : [])) ?? [];
  const notes = ran.flatMap((r) => r.run.notes.map((n) => `Message ${r.number}: ${n}`));
  const columns = ran[0] ? [ran[0].run.overall, ...ran[0].run.groups[by]] : [];

  return (
    <>
      <PageHeader
        title="Message heatmap"
        sub="Compare up to five messages and see how each might land with broad groups of fictional undecided voters."
      />
      <Panel title="Your messages" className="mb-4" right={<Pill>Demo data</Pill>}>
        <form onSubmit={submit}>
          <div className="space-y-4">
            {drafts.map((d, i) => (
              <div key={d.id}>
                <div className="mb-1 flex min-h-9 items-center justify-between">
                  <Label htmlFor={`message-${d.id}`}>Message {i + 1}</Label>
                  {drafts.length > 1 && (
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      aria-label={`Remove message ${i + 1}`}
                      onClick={() => edit(drafts.filter((x) => x.id !== d.id))}
                    >
                      <X className="size-4" />
                    </Button>
                  )}
                </div>
                <Textarea
                  id={`message-${d.id}`}
                  value={d.text}
                  maxLength={MAX_MESSAGE}
                  className="min-h-16 text-base"
                  onChange={(e) =>
                    edit(drafts.map((x) => (x.id === d.id ? { ...x, text: e.target.value } : x)))
                  }
                />
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="submit" disabled={busy || drafts.some((d) => !d.text.trim())}>
              Compare messages
            </Button>
            <Button
              type="button"
              variant="outline"
              disabled={drafts.length >= MAX_MESSAGES}
              onClick={() => edit([...drafts, { id: nextId.current++, text: "" }])}
            >
              <Plus className="size-4" /> Add message
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            This demo matches simple text patterns. No AI is connected and it does not understand
            meaning. Don't enter private or personal data.
          </p>
        </form>
        {failed && (
          <p role="alert" className="mt-4 text-sm text-warning">
            Something went wrong. Try again.
          </p>
        )}
      </Panel>

      <div ref={output} aria-live="polite" className="scroll-mt-20 md:scroll-mt-4">
        {blocked && blocked.length > 0 && (
          <div className="mb-4 rounded-md border border-warning/50 bg-warning/10 p-3 text-sm">
            {blocked.map((b) => (
              <p key={b.id}>
                <span className="font-medium text-warning">Message {b.number} wasn't run.</span>{" "}
                {b.reasons.join(". ")}.
              </p>
            ))}
          </div>
        )}
        {ran.length > 0 && (
          <Panel title="Simulated shift by group" right={<Prov kind="simulated" />}>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="text-sm text-muted-foreground">Group by</span>
              <div role="group" aria-label="Group by" className="flex gap-1">
                {groupings.map((g) => (
                  <Button
                    key={g.key}
                    size="sm"
                    variant={by === g.key ? "default" : "outline"}
                    aria-pressed={by === g.key}
                    onClick={() => setBy(g.key)}
                  >
                    {g.label}
                  </Button>
                ))}
              </div>
            </div>
            <Legend />

            <table className="hidden w-full table-fixed border-separate border-spacing-0.5 text-left lg:table">
              <caption className="sr-only">
                Net simulated shift per 100 people, by message and group
              </caption>
              <thead className="align-bottom text-xs">
                <tr>
                  <th scope="col" className="w-1/5 p-2 font-normal text-muted-foreground">
                    Message
                  </th>
                  {columns.map((c) => (
                    <th key={c.label} scope="col" className="p-2 font-medium">
                      {c.label}
                      <span className="block font-normal text-muted-foreground">
                        {c.size} personas
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {ran.map((r) => (
                  <tr key={r.id}>
                    <th scope="row" className="p-2 align-top text-xs font-normal">
                      <span className="font-medium">Message {r.number}</span>
                      <span className="mt-1 line-clamp-3 break-words text-muted-foreground">
                        {r.run.message}
                      </span>
                    </th>
                    {[r.run.overall, ...r.run.groups[by]].map((g) => (
                      <td
                        key={g.label}
                        className="rounded bg-surface p-2 align-top"
                        style={{ backgroundColor: cellColor(g) }}
                      >
                        <Shift group={g} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="space-y-6 lg:hidden">
              {ran.map((r) => (
                <section key={r.id} aria-label={`Message ${r.number}`}>
                  <h3 className="text-sm font-medium">Message {r.number}</h3>
                  <p className="mt-1 break-words text-sm text-muted-foreground">{r.run.message}</p>
                  <dl className="mt-2 grid grid-cols-2 gap-0.5 sm:grid-cols-3">
                    {[r.run.overall, ...r.run.groups[by]].map((g) => (
                      <div
                        key={g.label}
                        className="rounded bg-surface p-2.5"
                        style={{ backgroundColor: cellColor(g) }}
                      >
                        <dt className="text-xs">
                          {g.label}
                          <span className="block text-foreground/70">{g.size} personas</span>
                        </dt>
                        <dd className="mt-1">
                          <Shift group={g} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </section>
              ))}
            </div>

            {notes.length > 0 && (
              <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-warning">
                {notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
            {by === "state" && (
              <p className="mt-3 text-sm text-warning">
                This demo has no state data and treats all three states the same, so any difference
                between them is chance.
              </p>
            )}
            <p className="mt-4 text-xs text-muted-foreground">
              Each number is people who moved closer to For, minus people who moved closer to
              Against, per 100 in the group. The smaller line is the middle 90% of 200 reruns with
              added noise. When it includes zero, the cell says "No clear effect". These are small
              groups of fictional personas, so the numbers don't describe real people or predict
              votes.
            </p>
          </Panel>
        )}
      </div>
    </>
  );
}

function Legend() {
  const swatch = (pole: string, depth: number) => ({
    backgroundColor: `color-mix(in oklab, var(${pole}) ${depth}%, var(--surface))`,
  });
  return (
    <div className="mb-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <ArrowDown className="size-3.5" aria-hidden="true" /> Towards Against
        <span className="flex gap-0.5" aria-hidden="true">
          {[50, 32, 18].map((d) => (
            <span key={d} className="h-3 w-5 rounded-sm" style={swatch("--stance-against", d)} />
          ))}
        </span>
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-3 w-5 rounded-sm border bg-surface" aria-hidden="true" /> No clear effect
      </span>
      <span className="flex items-center gap-1.5">
        <span className="flex gap-0.5" aria-hidden="true">
          {[18, 32, 50].map((d) => (
            <span key={d} className="h-3 w-5 rounded-sm" style={swatch("--stance-for", d)} />
          ))}
        </span>
        <ArrowUp className="size-3.5" aria-hidden="true" /> Towards For
      </span>
    </div>
  );
}
