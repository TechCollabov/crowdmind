import { checkMessage, patterns, readSignals } from "./crowd-engine";
import { criticisms, type CriticismKey, type GapKey } from "./sample-data";

// Scripted demo stress test: text patterns only, no understanding and no fact checking.
// Replace `demoStressTester` with another `StressTester` to connect real AI (server-side).

export type Criticism = (typeof criticisms)[number] & { because: string[] };
export type Claim = { text: string; sourced: boolean };
export type RewritePart = { text: string } | { gap: GapKey; before: string; after: string };
export type Rewrite = { parts: RewritePart[]; gaps: GapKey[]; removed: string[] };
export type StressTest = {
  message: string;
  criticisms: Criticism[];
  claims: Claim[];
  rewrite: Rewrite | null;
};
export type StressResult = { ok: true; test: StressTest } | { ok: false; reasons: string[] };
export interface StressTester {
  run(message: string): Promise<StressResult>;
}

const MAX_CRITICISMS = 4;
const sentencesOf = (text: string) =>
  text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
const matches = (text: string, rule: RegExp) => [
  ...new Set([...text.matchAll(new RegExp(rule.source, "gi"))].map((m) => m[0].toLowerCase())),
];
const factual =
  /\d|\b(most|least|fewer|more than|less than|highest|lowest|fastest|biggest|worst|record|doubled?|tripled?|halved|rose|risen|fell|fallen|increased?|decreased?|per ?cent|majority|proven?|studies|research|always|never|nobody|the only)\b/i;

/** A source covers the claims before it, back to the previous source. It is noted, never verified. */
function findClaims(sentences: string[]): Claim[] {
  return sentences.flatMap((text, i) => {
    const isSourceLine = /^\s*(sources?:|https?:\/\/)/i.test(text);
    if (isSourceLine || !(factual.test(text) || patterns.attack.test(text))) return [];
    const sourced = sentences.slice(i).some((s) => patterns.source.test(s));
    // An attack is never "covered" by a source given for the plan.
    return [{ text, sourced: sourced && !patterns.attack.test(text) }];
  });
}

/** Only removes the writer's own sentences and leaves gaps. It never adds facts. */
function suggestRewrite(sentences: string[]): Rewrite | null {
  const risky = (s: string) => patterns.attack.test(s) || patterns.absolute.test(s);
  const removed = sentences.filter(risky);
  const kept = sentences.filter((s) => !risky(s));
  const isSource = (s: string) => /^\s*sources?:/i.test(s);
  const body = kept.filter((s) => !isSource(s));
  const keptText = kept.join(" ");
  const parts: RewritePart[] = body.map((text) => ({ text }));
  const need = (gap: GapKey, before: string, after: string) => parts.push({ gap, before, after });
  if (!patterns.figure.test(body.join(" "))) need("plan", "We will ", ".");
  if (!patterns.cost.test(keptText)) {
    need("cost", "It will cost ", ",");
    need("funding", "paid for by ", ".");
  }
  if (!patterns.tradeoff.test(keptText)) need("tradeoff", "The trade-off is that ", ".");
  for (const text of kept.filter(isSource)) parts.push({ text });
  if (!patterns.source.test(keptText)) need("source", "Source: ", ".");
  const gaps = parts.flatMap((p) => ("gap" in p ? [p.gap] : []));
  return gaps.length || removed.length ? { parts, gaps, removed } : null;
}

export function fillRewrite(rewrite: Rewrite, values: Partial<Record<GapKey, string>>) {
  return rewrite.parts
    .map((p) => {
      if (!("gap" in p)) return p.text;
      const value = values[p.gap]?.trim().replace(/[.,;\s]+$/, "");
      return `${p.before}${value || "[…]"}${p.after}`;
    })
    .join(" ");
}

function stressTest(message: string): StressResult {
  const checked = checkMessage(message);
  if (!checked.ok) return checked;
  const text = checked.message;
  const { drivers } = readSignals(text);
  const has = (d: (typeof drivers)[number]) => drivers.includes(d);
  const applies: Record<CriticismKey, boolean> = {
    attack: has("attack"),
    absolute: has("absolute"),
    unsourced: has("unsourced"),
    vague: has("vague"),
    noCost: !has("cost"),
    noSource: !has("source") && !has("unsourced"),
    hard: has("hard"),
    shouting: has("shouting"),
    costDetail: has("cost"),
    tradeoffLosers: has("tradeoff"),
    noTradeoff: !has("tradeoff"),
    sourceCheck: has("source"),
    alternatives: true,
  };
  const because = (key: CriticismKey) =>
    key === "attack" || key === "absolute" ? matches(text, patterns[key]) : [];
  const sentences = sentencesOf(text);
  return {
    ok: true,
    test: {
      message: text,
      criticisms: criticisms
        .filter((c) => applies[c.key])
        .slice(0, MAX_CRITICISMS)
        .map((c) => ({ ...c, because: because(c.key) })),
      claims: findClaims(sentences),
      rewrite: suggestRewrite(sentences),
    },
  };
}

export const demoStressTester: StressTester = { run: async (message) => stressTest(message) };
