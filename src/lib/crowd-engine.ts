import {
  crowdAges,
  crowdAreas,
  crowdStates,
  crowdIssues,
  crowdJobs,
  crowdObjections,
  crowdReactions,
  crowdReasons,
  type DriverKey,
  type IssueKey,
  type ObjectionKey,
  type ReasonKey,
} from "./sample-data";
import { checkDemoRequest } from "./demo-rules";

// Seeded demo engine: the same message always gives the same result. It matches
// simple text signals and does not understand meaning. All output is fictional.
// Replace `demoCrowdEngine` with another `CrowdEngine` to connect real AI (server-side).

export type Stance = "against" | "unsure" | "for";
export const stances: Stance[] = ["against", "unsure", "for"];
export type Totals = Record<Stance, number>;
export type Persona = {
  id: number;
  age: string;
  job: string;
  area: string;
  state: string;
  issue: IssueKey;
  issueLabel: string;
  leaning: "Leans for" | "Leans against" | "No clear lean";
  type: string;
  reason: string;
  reasonKey: ReasonKey;
  /** Starting position, -100 (against) to 100 (for). */
  start: number;
  stance: Stance;
};
export type Reaction = {
  id: number;
  before: Stance;
  after: Stance;
  shift: number;
  reaction: string;
  objection: string;
  objectionKey: ObjectionKey;
  question: string;
  trust: "Low" | "Medium" | "High";
};
export type Verdict = "towards-for" | "towards-against" | "unclear";
export type GroupBy = "type" | "age" | "area" | "state";
/** Net movement in one broad group: people moving closer to For minus closer to Against, per 100. */
export type GroupShift = {
  label: string;
  size: number;
  shift: number;
  range: [number, number];
  verdict: Verdict;
};
export type CrowdRun = {
  message: string;
  topic: string | null;
  reactions: Reaction[];
  before: Totals;
  after: Totals;
  /** People who moved a step or more towards For, or away from it. */
  gained: number;
  lost: number;
  range: Record<Stance, [number, number]>;
  verdict: Verdict;
  overall: GroupShift;
  groups: Record<GroupBy, GroupShift[]>;
  notes: string[];
};
export type CrowdResult = { ok: true; run: CrowdRun } | { ok: false; reasons: string[] };
export interface CrowdEngine {
  personas: Persona[];
  run(message: string): Promise<CrowdResult>;
}

/** The person whose position changed most in the direction the crowd moved, or null if nobody changed. */
export function biggestMover(run: CrowdRun): Reaction | null {
  const rank = (r: Reaction) =>
    run.verdict === "towards-for"
      ? r.shift
      : run.verdict === "towards-against"
        ? -r.shift
        : Math.abs(r.shift);
  return run.reactions
    .filter((r) => r.before !== r.after)
    .reduce<Reaction | null>((best, r) => (!best || rank(r) > rank(best) ? r : best), null);
}

export const CROWD_SIZE = 200;
export const MAX_MESSAGE = 600;
const RERUNS = 200;

function hash(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}
export function rng(seed: string) {
  let a = hash(seed);
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = <T>(items: readonly T[], r: number): T =>
  items[Math.min(items.length - 1, Math.floor(r * items.length))] as T;
const stanceOf = (score: number): Stance =>
  score > 25 ? "for" : score < -25 ? "against" : "unsure";
const count = (items: Stance[]): Totals => {
  const totals: Totals = { against: 0, unsure: 0, for: 0 };
  for (const s of items) totals[s]++;
  return totals;
};

// Attributes are drawn independently, so no age, job, area or state implies an issue, leaning or reason.
function makePersonas(): Persona[] {
  return Array.from({ length: CROWD_SIZE }, (_, i) => {
    const r = rng(`persona-${i}`);
    const age = pick(crowdAges, r());
    const jobRoll = r();
    const job =
      age === "65+" && jobRoll < 0.7
        ? "Retired"
        : age === "18–24" && jobRoll < 0.4
          ? "Student"
          : pick(crowdJobs, r());
    const issue = pick(crowdIssues, r());
    const kind = crowdReasons[i % crowdReasons.length]!;
    // Average of two draws keeps most people near the middle.
    const start = Math.round(((r() + r()) / 2 - 0.5) * 110);
    return {
      id: i + 1,
      age,
      job,
      area: pick(crowdAreas, r()),
      // Its own draw, and never used in a reaction: states only differ by chance.
      state: pick(crowdStates, rng(`state-${i}`)()),
      issue: issue.key,
      issueLabel: issue.label,
      leaning: start > 12 ? "Leans for" : start < -12 ? "Leans against" : "No clear lean",
      type: kind.type,
      reason: kind.reason,
      reasonKey: kind.key,
      start,
      stance: stanceOf(start),
    };
  });
}

const topicRules: [IssueKey, RegExp][] = [
  ["transport", /\b(bus(es)?|trains?|transit|transport|roads?|rail|cycl\w+|commut\w+)\b/gi],
  ["health", /\b(health\w*|hospitals?|doctors?|nurses?|clinics?|medical)\b/gi],
  ["housing", /\b(hous(e|es|ing)|homes?|rents?|mortgages?|tenants?)\b/gi],
  ["costs", /\b(cost of living|bills?|prices?|wages?|tax(es)?|afford\w*|inflation)\b/gi],
  ["schools", /\b(schools?|teachers?|education|pupils?|students?|classrooms?|child ?care)\b/gi],
  ["jobs", /\b(jobs?|employment|work(ers|places?)|business(es)?|apprentice\w*)\b/gi],
  ["safety", /\b(crime|police|safety|safer|streetlights?)\b/gi],
  [
    "environment",
    /\b(climate|environment\w*|clean (air|energy|water)|parks?|pollution|recycl\w+|solar)\b/gi,
  ],
];

/** Shared text patterns. They spot wording, not meaning. */
export const patterns = {
  source:
    /https?:\/\/|\bsources?:|\baccording to\b|\bpublished (by|in)\b|\bsee (page|the report)\b/i,
  figure: /\d/,
  cost: /\b(paid for|funded|funding (comes|from)|pay for (it|this)|costs? (about |around |up to )?[$£€]?\d)/i,
  tradeoff:
    /\b(trade-?offs?|will (have to )?wait|won't be able|in return|downsides?|means (less|fewer)|instead of|not everyone will)\b/i,
  absolute:
    /\b(always|never|guarantee\w*|everyone|nobody|only we|100%|the best|world-class|solve every\w*)\b/i,
  attack:
    /\b(liars?|lie|lies|lying|corrupt\w*|disaster|idiots?|traitors?|enem(y|ies)|evil|crooks?|stupid|disgrace\w*|destroy(ing|ed)?)\b/i,
};

export function readSignals(message: string) {
  const words = message.match(/[\p{L}\p{N}'’-]+/gu) ?? [];
  const sentences = message.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim());
  const perSentence = words.length / Math.max(1, sentences.length);
  const letters = message.replace(/[^\p{L}]/gu, "");
  const capsWords = words.filter(
    (w) => w.length > 3 && w === w.toUpperCase() && /\p{L}/u.test(w),
  ).length;
  const source = patterns.source.test(message);
  const figure = patterns.figure.test(message.replace(/https?:\/\/\S+/g, ""));
  const cost = patterns.cost.test(message);
  const tradeoff = patterns.tradeoff.test(message);
  const drivers: DriverKey[] = [];
  if (source) drivers.push("source");
  if (cost) drivers.push("cost");
  if (tradeoff) drivers.push("tradeoff");
  if (figure) drivers.push("specific");
  if (figure && !source) drivers.push("unsourced");
  if (!figure && !cost && !source) drivers.push("vague");
  if (patterns.absolute.test(message)) drivers.push("absolute");
  if (patterns.attack.test(message)) drivers.push("attack");
  if (
    (message.match(/!/g)?.length ?? 0) > 1 ||
    (letters.length > 12 && capsWords > words.length / 3)
  )
    drivers.push("shouting");
  if (perSentence > 26 || words.length > 90) drivers.push("hard");
  else if (perSentence <= 16) drivers.push("plain");
  let topic: IssueKey | null = null;
  let best = 0;
  for (const [key, rule] of topicRules) {
    const hits = message.match(rule)?.length ?? 0;
    if (hits > best) {
      best = hits;
      topic = key;
    }
  }
  return { drivers, topic, words: words.length };
}

type Weights = Record<Exclude<DriverKey, "outlook">, number>;
const base: Weights = {
  source: 7,
  cost: 7,
  tradeoff: 5,
  specific: 6,
  plain: 4,
  absolute: -8,
  attack: -12,
  unsourced: -6,
  vague: -7,
  hard: -8,
  shouting: -5,
};
// What each type weighs more heavily. Individuals still vary widely around this.
const emphasis: Record<ReasonKey, Partial<Weights>> = {
  numbers: { source: 11, cost: 12, unsourced: -11, vague: -10 },
  trust: { source: 10, tradeoff: 9, absolute: -14, plain: 2 },
  time: { plain: 10, hard: -15, source: 3 },
  balanced: { tradeoff: 11, attack: -17, shouting: -8 },
  overlooked: { specific: 10, vague: -11, attack: -9 },
};

function react(p: Persona, signals: ReturnType<typeof readSignals>, key: string) {
  const own = rng(`traits-${p.id}`);
  const effects = new Map<DriverKey, number>();
  const weights = { ...base, ...emphasis[p.reasonKey] };
  const relevance = signals.topic === p.issue ? 1.25 : signals.topic ? 0.9 : 0.75;
  // Draw a sensitivity for every signal, so one edit never reshuffles the rest.
  for (const driver of Object.keys(base) as (keyof Weights)[]) {
    const sensitivity = 0.1 + own() * 1.7;
    if (!signals.drivers.includes(driver)) continue;
    const effect = weights[driver] * sensitivity * relevance * 0.6;
    // People give a little less weight to what cuts against their leaning, in both directions.
    effects.set(driver, effect * p.start < 0 ? effect * 0.8 : effect);
  }
  // A stable personal view on each topic: some people simply disagree.
  const outlook = (rng(`outlook-${p.id}-${signals.topic ?? "general"}`)() * 2 - 1) * 30;
  effects.set("outlook", outlook);
  const jitter = (rng(`${key}-${p.id}`)() * 2 - 1) * 4;
  const shift = [...effects.values()].reduce((a, b) => a + b, jitter);
  return { effects, shift, outlook };
}

function explain(
  p: Persona,
  signals: ReturnType<typeof readSignals>,
  effects: Map<DriverKey, number>,
  shift: number,
  outlook: number,
  key: string,
) {
  const r = rng(`words-${key}-${p.id}`);
  const has = (d: DriverKey) => signals.drivers.includes(d);
  const direction = shift > 6 ? "up" : shift < -6 ? "down" : "flat";
  let reaction: string;
  if (direction === "flat") reaction = pick(crowdReactions.flat, r());
  else {
    const sign = direction === "up" ? 1 : -1;
    const top = [...effects.entries()].sort((a, b) => (b[1] - a[1]) * sign)[0]!;
    reaction = pick(crowdReactions[direction][top[0]], r());
  }
  const options: [ObjectionKey, number][] = [];
  const add = (k: ObjectionKey, when: boolean, weight: number) => {
    if (when) options.push([k, weight]);
  };
  add("noCost", !has("cost"), p.reasonKey === "numbers" ? 3 : 1.2);
  add("noSource", !has("source"), p.reasonKey === "trust" ? 2.5 : 1);
  add("absolute", has("absolute"), p.reasonKey === "trust" ? 3 : 1.5);
  add("attack", has("attack"), p.reasonKey === "balanced" ? 4 : 2);
  add("vague", has("vague"), p.reasonKey === "overlooked" ? 3 : 1.5);
  add("hardToRead", has("hard"), p.reasonKey === "time" ? 5 : 1.5);
  add(
    "otherIssue",
    signals.topic !== null && signals.topic !== p.issue,
    p.reasonKey === "overlooked" ? 1.5 : 0.6,
  );
  add("disagree", outlook < -6, 1.5);
  add("none", shift > 6 && has("source") && has("cost"), 2);
  if (!options.length) options.push(["none", 1]);
  let roll = r() * options.reduce((sum, o) => sum + o[1], 0);
  const chosen = (options.find((o) => (roll -= o[1]) <= 0) ?? options[0]!)[0];
  const fill = (text: string) => text.replace("{issue}", p.issueLabel.toLowerCase());
  const trustScore =
    44 +
    (rng(`trust-${p.id}`)() - 0.5) * 44 +
    (has("source") ? 14 : 0) +
    (has("cost") ? 8 : 0) +
    (has("tradeoff") ? 8 : 0) -
    (has("absolute") ? 12 : 0) -
    (has("attack") ? 14 : 0) -
    (has("unsourced") ? 8 : 0) -
    (has("vague") ? 6 : 0) -
    (p.reasonKey === "trust" ? 6 : 0);
  return {
    reaction,
    objectionKey: chosen,
    objection: fill(pick(crowdObjections[chosen].objections, r())),
    question: fill(pick(crowdObjections[chosen].questions, r())),
    trust:
      trustScore < 40
        ? ("Low" as const)
        : trustScore < 64
          ? ("Medium" as const)
          : ("High" as const),
  };
}

const personas = makePersonas();

/** Tidies a message and applies the guardrails every tool must pass before it runs. */
export function checkMessage(
  message: string,
): { ok: true; message: string } | { ok: false; reasons: string[] } {
  const clean = message.trim().replace(/\s+/g, " ");
  if (readSignals(clean).words < 3)
    return { ok: false, reasons: ["Write at least three words so there is something to react to"] };
  if (clean.length > MAX_MESSAGE)
    return { ok: false, reasons: [`Keep the message under ${MAX_MESSAGE} characters`] };
  // Missing sources are shown in the results, not treated as a reason to block a draft.
  const check = checkDemoRequest(clean, "noted separately");
  return check.blocked ? { ok: false, reasons: check.flags } : { ok: true, message: clean };
}

function simulate(message: string): CrowdResult {
  const checked = checkMessage(message);
  if (!checked.ok) return checked;
  const clean = checked.message;
  const signals = readSignals(clean);
  const key = clean.toLowerCase();
  const scores: number[] = [];
  const reactions = personas.map((p): Reaction => {
    const { effects, shift, outlook } = react(p, signals, key);
    scores.push(p.start + shift);
    return {
      id: p.id,
      before: p.stance,
      after: stanceOf(p.start + shift),
      shift: Math.round(shift),
      ...explain(p, signals, effects, shift, outlook, key),
    };
  });
  const before = count(personas.map((p) => p.stance));
  const after = count(reactions.map((r) => r.after));
  const step = (r: Reaction) => stances.indexOf(r.after) - stances.indexOf(r.before);

  // Rerun with extra noise: some shared by the whole crowd (the engine could be off), some personal.
  const noise = rng(`range-${key}`);
  const samples = Array.from({ length: RERUNS }, () => {
    const shared = (noise() + noise() - 1) * 12;
    return scores.map((s) => stanceOf(s + shared + (noise() * 2 - 1) * 12));
  });
  const sampleTotals = samples.map(count);
  const middle = (values: number[], point: number): [number, number] => {
    const sorted = [...values].sort((a, b) => a - b);
    return [
      Math.min(point, sorted[Math.floor(RERUNS * 0.05)]!),
      Math.max(point, sorted[Math.floor(RERUNS * 0.95)]!),
    ];
  };
  const range = Object.fromEntries(
    stances.map((s) => [
      s,
      middle(
        sampleTotals.map((t) => t[s]),
        after[s],
      ),
    ]),
  ) as CrowdRun["range"];
  const direction = (from: Stance, to: Stance) =>
    Math.sign(stances.indexOf(to) - stances.indexOf(from));
  const measure = (label: string, belongs: (p: Persona) => boolean): GroupShift => {
    const members = personas.flatMap((p, i) => (belongs(p) ? [i] : []));
    const net = (result: Stance[]) =>
      Math.round(
        (members.reduce((sum, i) => sum + direction(personas[i]!.stance, result[i]!), 0) /
          members.length) *
          100,
      );
    const shift = net(reactions.map((r) => r.after));
    const [low, high] = middle(samples.map(net), shift);
    return {
      label,
      size: members.length,
      shift,
      range: [low, high],
      verdict: low > 0 ? "towards-for" : high < 0 ? "towards-against" : "unclear",
    };
  };
  const overall = measure("Everyone", () => true);

  const notes: string[] = [];
  if (signals.drivers.includes("unsourced"))
    notes.push("This message uses a figure without a source. Add one before anyone approves it.");
  if (
    /\b(polling (place|station|day)|polls (open|close)|election day|register to vote|voter registration|ballots?)\b/i.test(
      clean,
    )
  )
    notes.push(
      "This message mentions voting arrangements. Check every date and rule with the official election authority.",
    );
  if (!signals.topic)
    notes.push("No known topic was recognised, so this result is especially rough.");

  return {
    ok: true,
    run: {
      message: clean,
      topic: crowdIssues.find((i) => i.key === signals.topic)?.label ?? null,
      reactions,
      before,
      after,
      gained: reactions.filter((r) => step(r) > 0).length,
      lost: reactions.filter((r) => step(r) < 0).length,
      range,
      verdict: overall.verdict,
      overall,
      groups: {
        type: crowdReasons.map((k) => measure(k.type, (p) => p.reasonKey === k.key)),
        age: crowdAges.map((age) => measure(age, (p) => p.age === age)),
        area: crowdAreas.map((area) => measure(area, (p) => p.area === area)),
        state: crowdStates.map((state) => measure(state, (p) => p.state === state)),
      },
      notes,
    },
  };
}

export const demoCrowdEngine: CrowdEngine = { personas, run: async (message) => simulate(message) };
