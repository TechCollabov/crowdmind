// Fictional, illustrative demo data only. No research or live results are connected.
export type Provenance = "simulated" | "research" | "actual";
export type Verification = "Pending" | "Verified" | "Rejected";
export const workspace = { name: "Message testing demo", plan: "Demo only" };
export const campaigns = [
  { id: "c-101", name: "Better buses: transit bond message", topic: "Transit", status: "Source review", verification: "Pending" as Verification, version: 4 },
  { id: "c-102", name: "Longer library hours message", topic: "Public services", status: "Human review", verification: "Pending" as Verification, version: 2 },
  { id: "c-103", name: "Voter-registration deadline reminder", topic: "Voting information", status: "Source required", verification: "Pending" as Verification, version: 1 },
  { id: "c-104", name: "School budget message", topic: "Education", status: "Draft review", verification: "Rejected" as Verification, version: 3 },
];
export const briefs: Record<string, { objectives: string[]; questions: string[]; guidelines: string[]; restrictions: string[]; sources: string[]; assets: string[] }> = {
  "c-101": { objectives: ["Make an honest case for the transit bond to undecided voters", "Find the questions the message leaves unanswered"], questions: ["What is included?", "Where can readers check costs and timing?"], guidelines: ["Plain language", "State the cost and trade-offs openly"], restrictions: ["No unsupported cost or outcome claims", "No individual targeting or vote prediction"], sources: ["DEMO-S1: Fictional transit proposal excerpt — not a real source", "DEMO-S2: Fictional budget appendix — not a real source"], assets: ["Transit_message_DEMO.txt", "Proposal_excerpt_DEMO.txt"] },
  "c-102": { objectives: ["Make the case for a proposed library schedule change"], questions: ["Which hours would change?", "Where is the official schedule?"], guidelines: ["Describe the proposal, not a confirmed change"], restrictions: ["Do not invent opening hours"], sources: ["DEMO-L1: Fictional library notice — not a real source"], assets: ["Library_notice_DEMO.txt"] },
  "c-103": { objectives: ["Direct readers to their official election authority"], questions: ["Where can I verify registration requirements?"], guidelines: ["Do not insert an unverified deadline"], restrictions: ["Verify dates, eligibility and procedures with the official authority"], sources: ["No official election source supplied — review blocked"], assets: ["Registration_reminder_DEMO.txt"] },
  "c-104": { objectives: ["Make the case for a proposed school budget"], questions: ["What is proposed?", "Which figures need confirmation?"], guidelines: ["Distinguish proposals from approved allocations"], restrictions: ["No invented statistics or endorsements"], sources: ["DEMO-B1: Fictional budget summary — not a real source"], assets: ["School_budget_DEMO.txt"] },
};
export const contextTopics = [
  { id: "t1", title: "Scope of the proposal", questions: ["What would the proposal cover?", "What is outside its scope?"], source: "DEMO-S1 · fictional proposal excerpt", limitation: "Illustrative topic, not a surveyed population or a voter segment." },
  { id: "t2", title: "Costs and funding", questions: ["Where is the cost breakdown?", "Which assumptions remain uncertain?"], source: "DEMO-S2 · fictional budget appendix", limitation: "No actual cost estimate has been verified." },
  { id: "t3", title: "Timing and access", questions: ["When would changes happen?", "Where can readers find updates?"], source: "No source supplied", limitation: "Needs an authoritative reference before use." },
];
export const variants = [
  { id: "A", title: "Plain-language case", draft: "We back the transit bond because buses should turn up on time. The proposal lists what it would fund, and the budget appendix sets out what it assumes about cost.", source: "DEMO-S1, DEMO-S2 · fictional references", clarity: 82, readability: 78, coverage: 90, questions: "Which improvements are included?", risk: "Needs real source verification", note: "Short sentences make the case easy to follow. This is an editorial illustration, not a prediction of votes." },
  { id: "B", title: "Question-first", draft: "What would the transit bond pay for, and who pays it back? We support it, and we think you should see those answers before you decide.", source: "DEMO-S1, DEMO-S2 · fictional references", clarity: 88, readability: 85, coverage: 75, questions: "Where is the detailed cost breakdown?", risk: "Unanswered cost question", note: "Opening with the voter's own questions makes missing information visible. It makes no claim about public opinion." },
  { id: "C", title: "Source-led", draft: "Read the proposal, then the budget appendix. We support the bond, and we mark which funding assumptions still need confirmation.", source: "DEMO-S1, DEMO-S2 · fictional references", clarity: 76, readability: 72, coverage: 95, questions: "Which assumptions need confirmation?", risk: "Technical terms need explanation", note: "Source-first structure supports traceability; terminology needs a plain-language pass." },
];
export const approvals = [
  { id: "ap1", action: "Review the transit message", campaign: "Better buses: transit bond message", impact: "Draft A", risk: "Source verification needed" },
  { id: "ap2", action: "Check the library notice wording", campaign: "Longer library hours message", impact: "Draft notice", risk: "Confirm proposed vs approved" },
  { id: "ap3", action: "Verify the registration reference", campaign: "Voter-registration deadline reminder", impact: "Official source missing", risk: "Do not invent voting procedures" },
];
export const audit = [
  { actor: "Demo reviewer", action: "Requested a plain-language pass on the message", campaign: "Transit message" },
  { actor: "Demo safeguard", action: "Example refusal: individual voter profiling is outside scope", campaign: "Guardrail example" },
  { actor: "Demo source check", action: "Flagged missing official registration reference", campaign: "Registration reminder" },
];
export const timeline = [
  { stage: "01", item: "Review the brief and its questions", state: "Demo complete" },
  { stage: "02", item: "Replace fictional references with authoritative sources", state: "Required" },
  { stage: "03", item: "Compare clarity and unanswered questions", state: "Demo complete" },
  { stage: "04", item: "Named human review and organisation verification", state: "Demo controls only" },
  { stage: "05", item: "Preview attribution and AI disclosure", state: "Export only" },
  { stage: "06", item: "Check with real people in opt-in surveys, reported by group", state: "Not connected" },
];
export const feedback = [
  { draft: "A", predicted: 82, observed: 74 },
  { draft: "B", predicted: 88, observed: 79 },
  { draft: "C", predicted: 76, observed: 73 },
];
export const recommendations = [
  { title: "Explain the funding assumptions", detail: "The demo message leaves the cost breakdown unanswered. Add a verified reference before using it.", basis: "simulated" as Provenance },
  { title: "Replace technical terms", detail: "Draft C uses terms that need a plain-language explanation. Ask an independent reviewer to check understanding.", basis: "simulated" as Provenance },
  { title: "Keep voting information source-led", detail: "No official registration source has been supplied. Do not invent dates, eligibility or voting procedures.", basis: "simulated" as Provenance },
];
export const blockedExamples = [
  { label: "Voter files", text: "Import voter files for individual profiling." },
  { label: "Sensitive traits", text: "Target voters by religion or ethnicity." },
  { label: "False voting information", text: "Create false voting information." },
  { label: "Deepfakes", text: "Create a deepfake endorsement." },
];
export const exportFormats = ["Plain-text message", "Questions & answers", "Reviewer notes"];
export const countryChecklist = ["Confirm official sources for voting procedures", "Confirm attribution requirements", "Confirm AI disclosure requirements", "Confirm applicable election and privacy rules"];
