import { rng } from "./crowd-engine";
import { learningStyles, learningTopics } from "./sample-data";

// A demo of learning from surveys. The surveys are invented, but the correction is really
// calculated from them. It only ever sees the surveys it has "collected": accuracy is always
// measured on a separate set that is kept aside.

export const SURVEYS_PER_STEP = 6;
export const MAX_SURVEYS = 60;
/** Points of average error at or under which a topic is steady enough to narrow down drafts. */
export const STEADY_ERROR = 6;
/** Fewer checks than this on a topic is never enough to rely on it. */
export const MIN_CHECKS = 6;

export type Survey = { topic: string; style: string; simulated: number; survey: number };
export type TopicRecord = { topic: string; checks: number; error: number; steady: boolean };
export type Step = {
  surveys: number;
  /** Average size of the gap on the surveys kept aside, in points. */
  before: number;
  after: number;
  /** Share of kept-aside message pairs where the better message was picked, out of 100. */
  picksBefore: number;
  picksAfter: number;
  topics: TopicRecord[];
  biggestMiss: Survey & { corrected: number };
};

function invent(seed: string, topicIndex: number, styleIndex: number): Survey {
  const topic = learningTopics[topicIndex]!;
  const style = learningStyles[styleIndex]!;
  const next = rng(seed);
  // Three draws averaged: mostly small wobbles, sometimes a large one.
  const wobble = (size: number) => (next() + next() + next() - 1.5) * size * 2;
  const opinion = 35 + next() * 30;
  const clamp = (n: number) => Math.round(Math.max(2, Math.min(98, n)));
  return {
    topic: topic.name,
    style: style.name,
    simulated: clamp(opinion + topic.lean + style.lean + wobble(topic.noise)),
    survey: clamp(opinion + wobble(2.5)),
  };
}

const T = learningTopics.length;
const K = learningStyles.length;
export const collected: Survey[] = Array.from({ length: MAX_SURVEYS }, (_, i) =>
  invent(`learn-${i}`, i % T, Math.floor(i / T) % K),
);
/** Five rounds of every topic and style. Never used to work out a correction. */
export const keptAside: Survey[] = Array.from({ length: T * K * 5 }, (_, i) =>
  invent(`check-${i}`, Math.floor(i / K) % T, i % K),
);

/** Works out how far off the simulation usually is, by topic and by style of message. */
export function learn(
  surveys: Survey[],
): (s: Pick<Survey, "topic" | "style" | "simulated">) => number {
  const topics = new Map<string, number>();
  const styles = new Map<string, number>();
  const update = (
    into: Map<string, number>,
    key: "topic" | "style",
    other: typeof topics,
    otherKey: "topic" | "style",
  ) => {
    for (const name of new Set(surveys.map((s) => s[key]))) {
      const rows = surveys.filter((s) => s[key] === name);
      const total = rows.reduce(
        (n, s) => n + s.simulated - s.survey - (other.get(s[otherKey]) ?? 0),
        0,
      );
      // Dividing by a few extra keeps corrections small until there is enough evidence.
      into.set(name, total / (rows.length + 2));
    }
  };
  for (let i = 0; i < 10; i++) {
    update(topics, "topic", styles, "style");
    update(styles, "style", topics, "topic");
  }
  return (s) =>
    Math.max(
      0,
      Math.min(100, s.simulated - (topics.get(s.topic) ?? 0) - (styles.get(s.style) ?? 0)),
    );
}

const average = (n: number[]) => n.reduce((a, b) => a + b, 0) / n.length;
const errorOf = (rows: Survey[], guess: (s: Survey) => number) =>
  average(rows.map((s) => Math.abs(guess(s) - s.survey)));

/** Two messages on one topic: did the higher guess go to the one real people preferred? */
function picks(guess: (s: Survey) => number) {
  let right = 0;
  let pairs = 0;
  for (let i = 0; i < keptAside.length; i += K)
    for (let a = i; a < i + K; a++)
      for (let b = a + 1; b < i + K; b++) {
        const real = keptAside[a]!.survey - keptAside[b]!.survey;
        if (real === 0) continue;
        pairs++;
        const guessed = guess(keptAside[a]!) - guess(keptAside[b]!);
        right += guessed === 0 ? 0.5 : Math.sign(guessed) === Math.sign(real) ? 1 : 0;
      }
  return (right / pairs) * 100;
}

export function stepAt(surveys: number): Step {
  const seen = collected.slice(0, surveys);
  const correct = learn(seen);
  const raw = (s: Survey) => s.simulated;
  const worst = [...keptAside].sort(
    (a, b) => Math.abs(correct(b) - b.survey) - Math.abs(correct(a) - a.survey),
  )[0]!;
  return {
    surveys,
    before: errorOf(keptAside, raw),
    after: errorOf(keptAside, correct),
    picksBefore: picks(raw),
    picksAfter: picks(correct),
    topics: learningTopics.map(({ name }) => {
      const checks = seen.filter((s) => s.topic === name).length;
      const error = errorOf(
        keptAside.filter((s) => s.topic === name),
        correct,
      );
      return { topic: name, checks, error, steady: checks >= MIN_CHECKS && error <= STEADY_ERROR };
    }),
    biggestMiss: { ...worst, corrected: Math.round(correct(worst)) },
  };
}

export const learningSteps: Step[] = Array.from(
  { length: MAX_SURVEYS / SURVEYS_PER_STEP + 1 },
  (_, i) => stepAt(i * SURVEYS_PER_STEP),
);
