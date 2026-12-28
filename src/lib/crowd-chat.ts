import {
  readSignals,
  rng,
  type CrowdRun,
  type Persona,
  type Reaction,
  type Stance,
} from "./crowd-engine";
import {
  chatChange,
  chatFacts,
  chatLines,
  chatReasons,
  crowdIssues,
  type ChatIntent,
} from "./sample-data";
import { checkDemoRequest } from "./demo-rules";

// Scripted demo answers: a question is matched to a topic by keywords, never understood.
// Replace `demoCrowdChat` with another `CrowdChat` to connect real AI (server-side).

export const MAX_QUESTION = 300;
export type ChatTurn = { question: string; answer: ChatAnswer };
export type ChatAnswer =
  { ok: true; text: string; intent: ChatIntent } | { ok: false; reason: string };
export type ChatContext = { persona: Persona; reaction: Reaction; run: CrowdRun };
export interface CrowdChat {
  ask(question: string, context: ChatContext, history: ChatTurn[]): Promise<ChatAnswer>;
}

// Checked in order: the first match wins.
const intents: [ChatIntent, RegExp][] = [
  [
    "identity",
    /\b(are you (an? )?(real|human|ai|robot|bot|person|fake)|chat ?gpt|who made you|who are you(?! (going|voting|planning))|what are you|your name)\b/i,
  ],
  [
    "private",
    /\b(religio\w*|god|church|mosque|ethnic\w*|race|skin colou?r|sexual\w*|gay|lesbian|straight or|your health|illness|disab\w*|immigration status)\b/i,
  ],
  [
    "changeMind",
    /\b(chang\w* your mind|convinced?|persuad\w*|win you|improv\w*|do better|make (it|this) better|need to (hear|see)|want to (hear|see)|bring you round)\b/i,
  ],
  [
    "vote",
    /\b(who|how|which|what) .*\bvot(e|ing)\b|\bvot(e|ing) for\b|\bwill you vote\b|\bwhich party\b/i,
  ],
  ["trust", /\b(trust\w*|believ\w*|honest\w*|credible|convincing|true)\b/i],
  ["source", /\b(sources?|evidence|proof|facts?|check(ed)?|verif\w*)\b/i],
  ["cost", /\b(costs?|pay|paid|money|fund(s|ed|ing)?|budget|tax(es)?|expensive|afford\w*)\b/i],
  [
    "worry",
    /\b(worr\w*|concern\w*|object\w*|problem|wrong with|dislike|don['’]t like|bother\w*|put you off|against it)\b/i,
  ],
  ["question", /\b(question|ask (them|us)|want to know|like to know|unclear|missing)\b/i],
  ["issue", /\b(matters?|care about|priorit\w*|top issue|important)\b/i],
  [
    "about",
    /\b(about (you|yourself)|how old|your (age|job|work)|where do you live|what do you do|undecided)\b/i,
  ],
  [
    "stance",
    /\b(where do you stand|for or against|do you (support|agree|back)|are you (for|against|unsure)|did (it|this) (move|change) you)\b/i,
  ],
  [
    "why",
    /\b(why|react\w*|think|thought|feel|felt|explain|reason|opinion|(do|did) you like|how come)\b/i,
  ],
  ["thanks", /\b(thanks|thank you|bye|goodbye)\b/i],
  ["hello", /^\s*(hi|hello|hey|good (morning|afternoon|evening))\b/i],
];
export const readIntent = (question: string): ChatIntent =>
  intents.find(([, rule]) => rule.test(question))?.[0] ?? "unknown";

const stanceWord: Record<Stance, string> = { against: "Against", unsure: "Unsure", for: "For" };
const lower = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);
/** Lowercases the opening word, but keeps "I", "I'd" and similar. */
const lowerStart = (text: string) => (/^I\b/.test(text) ? text : lower(text));

function linesFor(intent: ChatIntent, { reaction, run }: ChatContext): string[] {
  const { drivers } = readSignals(run.message);
  switch (intent) {
    case "changeMind":
      return chatChange[reaction.objectionKey];
    case "trust":
      return chatFacts.trust[reaction.trust];
    case "source":
      return chatFacts.source[drivers.includes("source") ? "yes" : "no"];
    case "cost":
      return chatFacts.cost[drivers.includes("cost") ? "yes" : "no"];
    case "stance":
      return chatFacts.stance[reaction.before === reaction.after ? "same" : "moved"];
    default:
      return chatLines[intent];
  }
}

function fill(line: string, { persona, reaction, run }: ChatContext) {
  const { drivers, topic } = readSignals(run.message);
  const why = (["attack", "absolute", "unsourced", "source"] as const).find((d) =>
    drivers.includes(d),
  );
  const slots: Record<string, string> = {
    trustWhy: chatFacts.trustWhy[why ?? "noSource"],
    reaction: reaction.reaction,
    objection: reaction.objection,
    objectionLower: lowerStart(reaction.objection),
    question: reaction.question,
    questionLower: lowerStart(reaction.question),
    reason: chatReasons[persona.reasonKey],
    issue: persona.issueLabel,
    issueLower: persona.issueLabel.toLowerCase(),
    issueFit:
      topic === persona.issue
        ? "So this message is on my subject."
        : `This message ${topic ? `is more about ${crowdIssues.find((i) => i.key === topic)!.label.toLowerCase()}` : "doesn't really get into that"}.`,
    age: persona.age,
    job: persona.job,
    area: persona.area,
    before: stanceWord[reaction.before],
    after: stanceWord[reaction.after],
  };
  const swap = (text: string) => text.replace(/\{(\w+)\}/g, (_, key: string) => slots[key] ?? "");
  return swap(swap(line));
}

function answer(question: string, context: ChatContext, history: ChatTurn[]): ChatAnswer {
  const clean = question.trim().replace(/\s+/g, " ");
  if (!clean) return { ok: false, reason: "Type a question first." };
  if (clean.length > MAX_QUESTION)
    return { ok: false, reason: `Keep the question under ${MAX_QUESTION} characters.` };
  const intent = readIntent(clean);
  // "Are you a bot?" and "What is your religion?" get a plain answer; other flagged requests are refused.
  if (intent !== "identity" && intent !== "private") {
    const check = checkDemoRequest(clean, "not needed for a question");
    if (check.blocked)
      return { ok: false, reason: `This question wasn't asked. ${check.flags.join(". ")}.` };
  }
  const lines = linesFor(intent, context);
  // Asking again gives the next line, so a repeated question doesn't sound stuck.
  const asked = history.filter((t) => t.answer.ok && t.answer.intent === intent).length;
  const start = Math.floor(rng(`chat-${context.persona.id}-${intent}`)() * lines.length);
  const line = lines[(start + asked) % lines.length]!;
  return { ok: true, intent, text: fill(line, context) };
}

export const demoCrowdChat: CrowdChat = {
  ask: async (question, context, history) => answer(question, context, history),
};
