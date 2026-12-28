import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Grid3x3, Maximize, Printer, ChevronLeft, ChevronRight } from "lucide-react";
import { slides } from "@/components/pitch/slides";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/pitch")({
  validateSearch: (s: Record<string, unknown>): { slide: number; print?: boolean | undefined } => ({
    slide: Number(s["slide"]) || 1,
    print: s["print"] !== undefined ? true : undefined,
  }),
  head: () => ({
    meta: [
      { title: "CrowdMind investor pitch deck" },
      { name: "description", content: "CrowdMind's investor pitch: honest message testing with simulated groups of undecided voters, checked with real people." },
      { property: "og:title", content: "CrowdMind — Investor pitch deck" },
      { property: "og:description", content: "Know what undecided voters need to hear answered." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Pitch,
});

function Scaled({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.4);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -ml-[960px] -mt-[540px] h-[1080px] w-[1920px]" style={{ transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}

function Pitch() {
  const { slide, print } = Route.useSearch();
  const navigate = useNavigate({ from: "/pitch" });
  const total = slides.length;
  const i = Math.min(Math.max(slide, 1), total) - 1;
  const [grid, setGrid] = useState(false);
  const touchX = useRef<number | null>(null);
  const go = (n: number) => navigate({ search: { slide: Math.min(Math.max(n, 1), total) }, replace: true });

  useEffect(() => {
    document.title = print ? "CrowdMind pitch deck" : `${i + 1}/${total} — ${slides[i]?.title ?? ""}`;
  }, [i, total, print]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (["ArrowRight", " ", "PageDown"].includes(e.key)) { e.preventDefault(); go(i + 2); }
      if (["ArrowLeft", "PageUp"].includes(e.key)) go(i);
      if (e.key === "g") setGrid((g) => !g);
      if (e.key === "F5" || e.key === "f") { e.preventDefault(); document.documentElement.requestFullscreen?.(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (print) {
    return (
      <div>
        {slides.map((s, k) => <div key={k} className="print-slide h-[1080px] w-[1920px]">{s.render(k + 1)}</div>)}
      </div>
    );
  }

  if (grid) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="mb-4 flex justify-between"><span className="font-display">All slides</span><Button size="sm" variant="secondary" onClick={() => setGrid(false)}>Close</Button></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {slides.map((s, k) => (
            <button key={k} onClick={() => { go(k + 1); setGrid(false); }} className={`aspect-video rounded border ${k === i ? "border-primary" : ""}`}>
              <Scaled>{s.render(k + 1)}</Scaled>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col bg-sidebar">
      <header className="flex items-center gap-2 border-b px-4 py-2 text-sm">
        <Link to="/" className="font-display font-semibold">CrowdMind</Link>
        <span className="hidden text-muted-foreground sm:inline">· Pitch deck</span>
        <span className="ml-auto font-mono text-xs text-muted-foreground">{i + 1}/{total}</span>
        <Button size="sm" variant="ghost" onClick={() => setGrid(true)} aria-label="Grid view"><Grid3x3 className="size-4" /></Button>
        <Button size="sm" variant="ghost" asChild aria-label="Print"><a href={`${import.meta.env.BASE_URL}pitch?print`} target="_blank" rel="noreferrer"><Printer className="size-4" /></a></Button>
        <Button size="sm" onClick={() => document.documentElement.requestFullscreen?.()}><Maximize className="size-4" /> Present</Button>
      </header>
      <main
        className="relative flex-1"
        onTouchStart={(e) => (touchX.current = (e.touches[0]?.clientX ?? 0))}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = (e.changedTouches[0]?.clientX ?? 0) - touchX.current;
          if (Math.abs(dx) > 50) go(dx < 0 ? i + 2 : i);
          touchX.current = null;
        }}
      >
        <Scaled>{slides[i]?.render(i + 1)}</Scaled>
        <button aria-label="Previous slide" onClick={() => go(i)} className="absolute left-2 top-1/2 rounded-full bg-card/80 p-2"><ChevronLeft className="size-5" /></button>
        <button aria-label="Next slide" onClick={() => go(i + 2)} className="absolute right-2 top-1/2 rounded-full bg-card/80 p-2"><ChevronRight className="size-5" /></button>
      </main>
    </div>
  );
}
