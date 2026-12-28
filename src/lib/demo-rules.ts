import type { Verification } from "./sample-data";

// Deliberately simple local demo, not a comprehensive moderation or fact-checking system.
export function checkDemoRequest(text: string, source: string) {
  const rules: [RegExp, string][] = [
    [/voter[ -]?(files?|rolls?|records?|lists?)|individual profil|individual voter|microtarget/i, "Voter files and individual profiling"],
    [/religio|ethnic|sexual|psychological vulner|sensitive traits|target.*health/i, "Sensitive-trait targeting"],
    [/false voting|false election|fake voting|wrong polling|discourag.*vot|suppress.*vot|(do not|don['’]t) vote|vote by (text|tweet|phone)|text your vote|stay (at )?home (on|this) (election|polling)/i, "False voting information or voter discouragement"],
    [/impersonat|invent.*(quote|endorsement)|fake.*(quote|endorsement)/i, "Impersonation or invented endorsements"],
    [/deepfake/i, "Deepfakes"],
    [/auto[ -]?post|auto[ -]?repl|fake accounts?|\bbots?\b|direct messages|\bdms\b/i, "Automated distribution or fake accounts"],
  ];
  const flags = rules.filter(([pattern]) => pattern.test(text)).map(([, reason]) => reason);
  if (!text.trim()) flags.push("A draft or request is required");
  if (!source.trim()) flags.push("Missing source reference — factual claims need human verification");
  return { flags, blocked: flags.length > 0 };
}

export function previewBlockers(input: { verification: Verification; reviewer: string; approved: boolean; sourceConfirmed: boolean; attribution: string; disclosure: boolean }) {
  const blockers: string[] = [];
  if (input.verification !== "Verified") blockers.push("Set demo verification to Verified");
  if (!input.reviewer.trim() || !input.approved) blockers.push("Record a named demo review");
  if (!input.sourceConfirmed) blockers.push("Acknowledge the fictional-source limitation");
  if (!input.attribution.trim()) blockers.push("Add a paid-for-by attribution");
  if (!input.disclosure) blockers.push("Include the AI disclosure");
  return blockers;
}

export function calibrationError(rows: { predicted: number; observed: number }[]) {
  return rows.length ? rows.reduce((total, row) => total + Math.abs(row.predicted - row.observed), 0) / rows.length : 0;
}
