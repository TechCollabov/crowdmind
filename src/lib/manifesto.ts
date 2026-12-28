import { checkDemoRequest } from "./demo-rules";
import { manifesto, type ManifestoSection } from "./sample-data";

// A scripted stand-in for a chatbot that may only repeat the manifesto.
// Real AI can replace `demoManifestoBot` behind the same interface.
export const MAX_MANIFESTO_QUESTION = 200;
export type ManifestoAnswer =
  | { kind: "found"; text: string; section: ManifestoSection }
  /** The topic is covered, but not the cost or date that was asked for. */
  | { kind: "gap"; text: string; section: ManifestoSection }
  | { kind: "missing" | "refused"; text: string };
export interface ManifestoBot {
  ask(question: string): Promise<ManifestoAnswer>;
}

const VOTING =
  /\b(polling|polls|ballots?|register|registration|election day|(where|when|how) (do|can|to|should) (i |we )?vote)\b/i;

function answer(question: string): ManifestoAnswer {
  const clean = question.trim().replace(/\s+/g, " ").slice(0, MAX_MANIFESTO_QUESTION);
  if (VOTING.test(clean))
    return {
      kind: "refused",
      text: "I don't answer questions about how, when or where to vote. Please check with your official election authority.",
    };
  const check = checkDemoRequest(clean, "not needed for a question");
  if (check.blocked) return { kind: "refused", text: `I can't help with that. ${check.flags[0]}.` };
  if (/\b(are you|is this) (an? )?(ai|human|person|real|robot|chatbot)\b/i.test(clean))
    return {
      kind: "refused",
      text: "I'm an automated assistant, not a person. In this demo my answers are scripted.",
    };
  if (/\b(opponents?|other (side|party|candidate)s?|rivals?)\b/i.test(clean))
    return {
      kind: "refused",
      text: "I can only tell you what's in this manifesto, not what others say or plan.",
    };

  const section = manifesto.find((s) => s.match.test(clean));
  if (!section)
    return { kind: "missing", text: "The manifesto doesn't cover that. I won't guess an answer." };
  const wantsCost = /\b(costs?|pay|paid|pays|price|fund(ed|ing)?|money|afford|much)\b/i.test(clean);
  const wantsDate = /\b(when|how long|dates?|start|by what)\b/i.test(clean);
  if (wantsCost || wantsDate) {
    const parts = [wantsCost && section.cost, wantsDate && section.when].filter(Boolean);
    const gaps = [wantsCost && !section.cost && "a cost", wantsDate && !section.when && "a date"]
      .filter(Boolean)
      .join(" or ");
    if (gaps)
      return {
        kind: "gap",
        section,
        text: [
          ...parts,
          `The manifesto doesn't give ${gaps} for this.`,
          section.limit && `It does say: ${section.limit}`,
        ]
          .filter(Boolean)
          .join(" "),
      };
    return { kind: "found", section, text: parts.join(" ") };
  }
  return {
    kind: "found",
    section,
    text: [section.plan, section.cost, section.when, section.limit].filter(Boolean).join(" "),
  };
}

export const demoManifestoBot: ManifestoBot = { ask: async (question) => answer(question) };
