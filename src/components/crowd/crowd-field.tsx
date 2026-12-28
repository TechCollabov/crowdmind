import { useLayoutEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { stances, type Persona, type Reaction, type Stance } from "@/lib/crowd-engine";
import { cn } from "@/lib/utils";

export const stanceLabel: Record<Stance, string> = {
  against: "Against",
  unsure: "Unsure",
  for: "For",
};
const stanceColor: Record<Stance, string> = {
  against: "text-stance-against",
  unsure: "text-stance-unsure",
  for: "text-stance-for",
};

/** Each position has its own shape as well as its own colour. */
export function StanceMark({
  stance,
  moved = false,
  className,
}: {
  stance: Stance;
  moved?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-6", stanceColor[stance], className)}
    >
      {stance === "against" && (
        <rect x="7" y="7" width="10" height="10" rx="1" fill="currentColor" />
      )}
      {stance === "unsure" && <circle cx="12" cy="12" r="5.5" fill="currentColor" />}
      {stance === "for" && <path d="M12 5.5 18.5 17h-13Z" fill="currentColor" />}
      {moved && (
        <circle cx="12" cy="12.5" r="10" fill="none" stroke="currentColor" strokeWidth="1.5" />
      )}
    </svg>
  );
}

const CELL = 24;
const HEAD = 34;
const PAD = 10;
const GAP = 10;

export function CrowdField({
  personas,
  reactions,
  view,
  selected,
  onSelect,
}: {
  personas: Persona[];
  reactions: Reaction[] | null;
  view: "before" | "after";
  selected: number | null;
  onSelect: (id: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const dots = useRef(new Map<number, HTMLButtonElement>());
  const [width, setWidth] = useState(0);
  const [focusId, setFocusId] = useState<number | null>(null);
  // Measure before the first paint, so phones never show the wide layout.
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(() => setWidth(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const layout = useMemo(() => {
    const w = width || 720;
    const stacked = w < 600;
    const zoneWidth = stacked ? w : (w - GAP * 2) / 3;
    const perRow = Math.max(1, Math.floor((zoneWidth - PAD * 2) / CELL));
    const groups = stances.map((stance) => ({
      stance,
      people: personas.filter(
        (p, i) => (view === "after" && reactions ? reactions[i]!.after : p.stance) === stance,
      ),
    }));
    const rows = groups.map((g) => Math.max(1, Math.ceil(g.people.length / perRow)));
    const tallest = Math.max(...rows);
    let top = 0;
    const zones = groups.map((g, z) => {
      const height = HEAD + (stacked ? rows[z]! : tallest) * CELL + PAD;
      const zone = {
        ...g,
        left: stacked ? 0 : z * (zoneWidth + GAP),
        top: stacked ? top : 0,
        height,
      };
      top += height + GAP;
      return zone;
    });
    return { zones, zoneWidth, perRow, height: stacked ? top - GAP : zones[0]!.height };
  }, [width, personas, reactions, view]);

  const order = layout.zones.flatMap((z) => z.people.map((p) => p.id));
  const place = new Map(
    layout.zones.flatMap((z) =>
      z.people.map(
        (p, i) =>
          [
            p.id,
            {
              stance: z.stance,
              x: z.left + PAD + (i % layout.perRow) * CELL,
              y: z.top + HEAD + Math.floor(i / layout.perRow) * CELL,
            },
          ] as const,
      ),
    ),
  );
  const tabStop = focusId ?? selected ?? order[0];

  const onKeyDown = (e: KeyboardEvent, id: number) => {
    const at = order.indexOf(id);
    const here = place.get(id)!;
    let next: number | undefined;
    if (e.key === "ArrowRight") next = order[at + 1];
    else if (e.key === "ArrowLeft") next = order[at - 1];
    else if (e.key === "Home") next = order[0];
    else if (e.key === "End") next = order.at(-1);
    else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      const sign = e.key === "ArrowDown" ? 1 : -1;
      next = order
        .map((other) => ({
          other,
          dy: (place.get(other)!.y - here.y) * sign,
          dx: Math.abs(place.get(other)!.x - here.x),
        }))
        .filter((o) => o.dy > 0 && o.dx < CELL)
        .sort((a, b) => a.dy - b.dy || a.dx - b.dx)[0]?.other;
    } else return;
    e.preventDefault();
    if (next !== undefined) dots.current.get(next)?.focus();
  };

  return (
    <div
      ref={box}
      role="group"
      aria-label="Crowd of 200 fictional personas. Use the arrow keys to move between people and Enter to open one."
      className={cn(
        "relative overflow-x-clip transition-[height] duration-700 motion-reduce:transition-none",
        !width && "invisible",
      )}
      style={{ height: layout.height }}
    >
      {layout.zones.map((z) => (
        <div
          key={z.stance}
          className="absolute rounded-md border bg-surface transition-all duration-700 motion-reduce:transition-none"
          style={{ left: z.left, top: z.top, width: layout.zoneWidth, height: z.height }}
        >
          <div className="flex items-center gap-1 px-2 pt-1.5 text-sm font-medium">
            <StanceMark stance={z.stance} className="size-5" />
            {stanceLabel[z.stance]}
            <span className="ml-auto pr-1 font-mono">{z.people.length}</span>
          </div>
        </div>
      ))}
      {personas.map((p, i) => {
        const at = place.get(p.id)!;
        const r = view === "after" ? reactions?.[i] : undefined;
        const moved = !!r && r.before !== r.after;
        return (
          <button
            key={p.id}
            ref={(el) => {
              if (el) dots.current.set(p.id, el);
              else dots.current.delete(p.id);
            }}
            type="button"
            tabIndex={p.id === tabStop ? 0 : -1}
            aria-pressed={selected === p.id}
            aria-label={`Persona ${p.id}, ${stanceLabel[at.stance]}${moved ? `, moved from ${stanceLabel[r.before]}` : ""}`}
            onClick={() => onSelect(p.id)}
            onFocus={() => setFocusId(p.id)}
            onKeyDown={(e) => onKeyDown(e, p.id)}
            className={cn(
              "absolute left-0 top-0 grid place-items-center rounded transition-transform duration-1000 ease-in-out hover:bg-accent focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-foreground motion-reduce:transition-none",
              selected === p.id && "z-10 bg-foreground/20 outline-2 outline-foreground",
            )}
            style={{
              width: CELL,
              height: CELL,
              transform: `translate(${at.x}px, ${at.y}px)`,
              transitionDelay: `${(p.id % 20) * 15}ms`,
            }}
          >
            <StanceMark stance={at.stance} moved={moved} />
          </button>
        );
      })}
    </div>
  );
}
