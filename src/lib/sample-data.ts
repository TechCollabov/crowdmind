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

// Live crowd demo content. Personas are generated from these lists and describe no real person.
export type IssueKey = "transport" | "health" | "housing" | "costs" | "schools" | "jobs" | "safety" | "environment";
export const crowdIssues: { key: IssueKey; label: string }[] = [
  { key: "transport", label: "Public transport" },
  { key: "health", label: "Health services" },
  { key: "housing", label: "Housing" },
  { key: "costs", label: "Cost of living" },
  { key: "schools", label: "Schools" },
  { key: "jobs", label: "Jobs" },
  { key: "safety", label: "Community safety" },
  { key: "environment", label: "Environment" },
];
export const crowdAges = ["18–24", "25–34", "35–49", "50–64", "65+"] as const;
export const crowdJobs = ["Office work", "Trades and manual work", "Retail and hospitality", "Public services", "Self-employed", "Caring for family", "Looking for work"] as const;
export const crowdAreas = ["City", "Suburb", "Small town", "Rural"] as const;
// Three of the closest states in recent presidential elections. No state data is used.
export const crowdStates = ["Pennsylvania", "Wisconsin", "Georgia"] as const;
export type ReasonKey = "numbers" | "trust" | "time" | "balanced" | "overlooked";
export const crowdReasons: { key: ReasonKey; type: string; reason: string }[] = [
  { key: "numbers", type: "Wants the numbers", reason: "Wants to see costs and evidence first" },
  { key: "trust", type: "Wary of promises", reason: "Has heard promises before and wants proof" },
  { key: "time", type: "Short on time", reason: "Hasn't had time to follow the details" },
  { key: "balanced", type: "Sees both sides", reason: "Finds good points on both sides" },
  { key: "overlooked", type: "Feels overlooked", reason: "Doesn't think this debate is about people like them" },
];
export const crowdExamples = [
  { label: "Attack", text: "The other side is a disaster. They always lie, and only we can guarantee buses that never run late!" },
  { label: "Vague promise", text: "We will build a better future with world-class public transport for everyone." },
  { label: "Specific plan", text: "We will add evening buses on 12 routes. It costs $4 million a year, paid for by the transit bond, so some road repairs will wait. Source: fictional transit plan, page 6." },
];

export type ObjectionKey = "noCost" | "noSource" | "absolute" | "attack" | "vague" | "hardToRead" | "otherIssue" | "disagree" | "none";
export const crowdObjections: Record<ObjectionKey, { objections: string[]; questions: string[] }> = {
  noCost: {
    objections: ["It doesn't say who pays.", "There's no mention of the cost.", "Someone has to fund this, and it skips that part."],
    questions: ["How will this be paid for?", "What would it cost each year?", "What gets cut to fund it?"],
  },
  noSource: {
    objections: ["I can't check any of this.", "There's nothing here to back it up.", "It asks me to take their word for it."],
    questions: ["Where can I read the evidence?", "Who checked these claims?", "Is there an independent source?"],
  },
  absolute: {
    objections: ["Nobody can promise that.", "It sounds too good to be true.", "Words like that make me doubt the rest."],
    questions: ["What happens if it doesn't work?", "What could go wrong?", "How would you be held to that?"],
  },
  attack: {
    objections: ["It's more about the other side than about me.", "The insults put me off.", "I want a plan, not a fight."],
    questions: ["What would you do yourselves?", "Can you make the case without the attacks?", "What is your own plan?"],
  },
  vague: {
    objections: ["I don't know what would really change.", "Anyone could say this.", "There's no detail to hold on to."],
    questions: ["What exactly would you do first?", "When would I notice a difference?", "Which places would this cover?"],
  },
  hardToRead: {
    objections: ["I lost the thread halfway through.", "It takes too long to get to the point.", "It reads like a report."],
    questions: ["What's the short version?", "What is the one thing I should know?", "Can you say that more simply?"],
  },
  otherIssue: {
    objections: ["My biggest worry is {issue}, and this isn't about that.", "It leaves out {issue}.", "I'd put {issue} first."],
    questions: ["What would you do about {issue}?", "Where would {issue} fit in?", "Would you treat {issue} as a priority too?"],
  },
  disagree: {
    objections: ["I'd rather see the money and effort go elsewhere.", "I'm not convinced this is the right approach.", "I see the point, but I'd do it differently."],
    questions: ["What other options did you look at?", "Why this and not something else?", "Would you change it if it isn't working?"],
  },
  none: {
    objections: ["Nothing major, but I'd want to see it delivered.", "No big objection. I'd still compare it with the alternatives.", "It's reasonable. The follow-through is what counts."],
    questions: ["How will you report on progress?", "What's the first step?", "When will we know if it worked?"],
  },
};
export type DriverKey = "source" | "cost" | "tradeoff" | "specific" | "plain" | "absolute" | "attack" | "unsourced" | "vague" | "hard" | "shouting" | "outlook";
export const crowdReactions: { up: Record<DriverKey, string[]>; down: Record<DriverKey, string[]>; flat: string[] } = {
  up: {
    source: ["I can look this up myself, and I like that.", "It points to where the claim comes from."],
    cost: ["It's upfront about the money.", "It tells me how it's paid for, which is rare."],
    tradeoff: ["It admits there's a downside. That feels honest.", "I respect that it says what has to wait."],
    specific: ["I can picture what would change.", "It's a real plan with real detail."],
    plain: ["It's short and I understood it first time.", "It gets to the point."],
    outlook: ["This is close to what I'd want anyway.", "It fits with how I see things."],
    absolute: ["It sounds confident."], attack: ["It says what it thinks."], unsourced: ["The figures caught my eye."], vague: ["I like the general idea."], hard: ["There's a lot in it."], shouting: ["It has energy."],
  },
  down: {
    absolute: ["Big promises make me trust it less.", "I've heard guarantees like that before."],
    attack: ["All that blame turned me off.", "It feels like a fight I don't want to join."],
    unsourced: ["Figures with no source make me suspicious.", "Where did that number come from?"],
    vague: ["It sounds nice but says very little.", "I couldn't tell you what they'd do."],
    hard: ["I gave up partway through.", "It's hard work to read."],
    shouting: ["It feels like I'm being shouted at.", "The tone is a bit much."],
    outlook: ["It isn't the direction I'd choose.", "This one just isn't for me."],
    source: ["The source didn't settle it for me."], cost: ["Now I know the cost, I like it less."], tradeoff: ["I don't like what gets left out."], specific: ["The detail makes me less sure."], plain: ["It's clear, but I don't agree."],
  },
  flat: ["It doesn't really change where I stand.", "I'm about where I was before.", "Fair enough, but I'm still thinking.", "I'd need more than this to move."],
};

// Scripted answers for "Ask this voter". {name} slots are filled from the persona and the message result.
export type ChatIntent = "identity" | "private" | "vote" | "changeMind" | "trust" | "source" | "cost" | "worry" | "question" | "issue" | "about" | "stance" | "why" | "hello" | "thanks" | "unknown";
export const chatSuggestions = ["Why did you react that way?", "What would change your mind?", "Do you trust this message?", "What matters most to you?"];
export const chatLines: Record<Exclude<ChatIntent, "changeMind" | "trust" | "source" | "cost" | "stance">, string[]> = {
  identity: ["I'm not a real person. I'm a fictional persona in a demo, and my answers are scripted. No AI is connected yet."],
  private: ["That isn't part of my persona. CrowdMind doesn't include religion, ethnicity, health or sexuality."],
  vote: ["I can't tell you that. I can only react to the message, and this demo doesn't predict votes."],
  why: ["{reaction}", "{reaction} Keep in mind I'm undecided because {reason}."],
  worry: ["{objection}", "Mainly this: {objectionLower}"],
  question: ["{question}", "I'd start with this: {questionLower}"],
  issue: ["{issue}. That's what I look for first in any message.", "Mostly {issueLower}. {issueFit}"],
  about: ["I'm in the {age} age group. My work situation is \"{job}\" and my area is \"{area}\". I'm undecided because {reason}."],
  hello: ["Hello. Ask me anything about the message I just saw."],
  thanks: ["You're welcome. Ask me something else if you like."],
  unknown: ["I don't have a scripted answer for that. Try asking why I reacted this way, what worries me or what would change my mind."],
};
export const chatReasons: Record<ReasonKey, string> = {
  numbers: "I want to see the costs and evidence first",
  trust: "I've heard promises before, so I want proof",
  time: "I haven't had time to follow the details",
  balanced: "I can see good points on both sides",
  overlooked: "I don't feel this debate is about people like me",
};
export const chatChange: Record<ObjectionKey, string[]> = {
  noCost: ["Tell me what it costs and who pays. Even a rough figure with a source would help.", "Be straight about the money. I'd listen to a clear answer on funding."],
  noSource: ["Show me where I can check it. A source I can look up myself would help.", "Point me to the evidence, ideally from someone independent."],
  absolute: ["Drop the big promises. Tell me what you expect and what could go wrong.", "Say what you can't guarantee. I'd trust the rest more."],
  attack: ["Leave out the attacks and tell me your own plan.", "Tell me what you'd do, not what's wrong with the others."],
  vague: ["Give me one concrete thing: what, where and by when.", "Tell me what would actually be different, with some detail."],
  hardToRead: ["Make it shorter. One main point in plain words.", "Start with the main point and cut the rest."],
  otherIssue: ["Tell me how this connects to {issueLower}. That's what I care about most.", "I'd need to hear something on {issueLower} too."],
  disagree: ["Maybe nothing. I'd just choose differently. But I'd read a fair comparison with the other options.", "I'm not sure you can. It's fine for people to disagree on this."],
  none: ["Show me regular progress and I'd feel surer about it.", "Tell me the first step and when it happens."],
};
export const chatFacts = {
  trust: {
    Low: ["Not much. {trustWhy}"],
    Medium: ["Partly. {trustWhy}"],
    High: ["Mostly, yes. {trustWhy}"],
  },
  trustWhy: {
    source: "It says where to check the claims, though I'd still look for myself.",
    attack: "The attacks make me wonder what it isn't telling me.",
    absolute: "Promises that big are hard to believe.",
    unsourced: "It uses a figure but doesn't say where it's from.",
    noSource: "There's nothing I can check.",
  },
  source: {
    yes: ["It mentions a source, so I could check it. I'd still want to know who wrote it.", "It gives me somewhere to look. That's a start."],
    no: ["It doesn't mention a source. I'd want one before I believed it.", "I couldn't find one, so I'm being careful with it."],
  },
  cost: {
    yes: ["It does cover the money. I'd still want to see the full breakdown.", "At least it talks about cost. I'd want to know if that figure could grow."],
    no: ["It doesn't say what it costs or who pays, so I can't judge that part.", "Good question. The message leaves that out."],
  },
  stance: {
    same: ["I was {after} before and I still am. It didn't move me across.", "Still {after}. It might have nudged me, but not enough to switch."],
    moved: ["I was {before} and now I'm {after}. It's only one message, though.", "It moved me from {before} to {after}. I could still change again."],
  },
};

// Opponent stress test content.
export type CriticismKey = "attack" | "absolute" | "unsourced" | "noCost" | "vague" | "noSource" | "hard" | "shouting" | "noTradeoff" | "costDetail" | "sourceCheck" | "tradeoffLosers" | "alternatives";
/** Listed strongest first. `line` is what a fair opponent could say; `fix` is the honest answer. */
export const criticisms: { key: CriticismKey; title: string; line: string; fix: string }[] = [
  { key: "attack", title: "Attacks instead of a plan", line: "They spend more time insulting us than telling you what they would do.", fix: "Take out the attack and use the space for your own plan." },
  { key: "absolute", title: "Promises too much", line: "Nobody can promise that. What happens when it doesn't come true?", fix: "Say what you expect to happen and what you can't guarantee." },
  { key: "unsourced", title: "Figures with no source", line: "Where does that number come from? They haven't shown you.", fix: "Name a source people can look up, or take the figure out." },
  { key: "vague", title: "No detail", line: "That could mean anything. Ask them what they would actually do.", fix: "Say what you would do, where and by when." },
  { key: "noCost", title: "Doesn't say who pays", line: "They want your support, but they haven't told you what it costs or who pays.", fix: "Give the cost and say where the money comes from." },
  { key: "noSource", title: "Nothing to check", line: "There's nothing here you can check for yourself.", fix: "Point to a document or report that people can read." },
  { key: "hard", title: "Hard to follow", line: "If the plan is good, why is it so hard to explain?", fix: "Cut it down to one main point in short sentences." },
  { key: "shouting", title: "Too loud", line: "All that shouting is covering for a thin argument.", fix: "Take out the capitals and extra exclamation marks." },
  { key: "costDetail", title: "Is that the full cost?", line: "Is that the full cost? Ask what happens if it goes over budget.", fix: "Say what the figure covers and what happens if costs rise." },
  { key: "tradeoffLosers", title: "Someone loses out", line: "They admit something has to give. Ask who will feel it most.", fix: "Be ready to say who is affected and what you would do for them." },
  { key: "noTradeoff", title: "Hides the downside", line: "Every choice has a downside, and they haven't told you this one's.", fix: "Say what would have to wait or change." },
  { key: "sourceCheck", title: "How good is the source?", line: "Who wrote that source, and did they have a reason to like this plan?", fix: "Say who published it and whether anyone independent has checked it." },
  { key: "alternatives", title: "Is it the best option?", line: "There were other ways to do this. Why did they pick this one?", fix: "Name the main alternative and say fairly why you chose this instead." },
];
export type GapKey = "plan" | "cost" | "funding" | "tradeoff" | "source";
export const rewriteGaps: Record<GapKey, { label: string; hint: string; demo: string }> = {
  plan: { label: "What would you do, where and by when?", hint: "open two clinics in the north by June", demo: "add evening buses on 12 routes by next summer" },
  cost: { label: "What does it cost?", hint: "$2 million a year", demo: "$4 million a year" },
  funding: { label: "Who or what pays for it?", hint: "the existing health budget", demo: "the transit bond" },
  tradeoff: { label: "What has to wait or change?", hint: "one older clinic will close", demo: "some road repairs will wait" },
  source: { label: "Where can people check this?", hint: "the name and page of a real document", demo: "fictional transit plan, page 6" },
};

// Prediction vs reality. Both columns are invented: no survey has been run.
// The gaps are deliberately large, close to what Pew found, so the demo doesn't flatter the product.
export type SurveyCheck = { topic: string; group: string; simulated: number; survey: number; people: number };
export const surveyChecks: SurveyCheck[] = [
  { topic: "Public transport", group: "City", simulated: 62, survey: 50, people: 240 },
  { topic: "Public transport", group: "Suburb", simulated: 57, survey: 46, people: 210 },
  { topic: "Public transport", group: "Small town", simulated: 49, survey: 44, people: 160 },
  { topic: "Public transport", group: "Rural", simulated: 46, survey: 25, people: 130 },
  { topic: "Health services", group: "City", simulated: 64, survey: 70, people: 250 },
  { topic: "Health services", group: "Suburb", simulated: 61, survey: 52, people: 220 },
  { topic: "Health services", group: "Small town", simulated: 60, survey: 66, people: 170 },
  { topic: "Health services", group: "Rural", simulated: 57, survey: 42, people: 140 },
  { topic: "Housing", group: "City", simulated: 58, survey: 39, people: 235 },
  { topic: "Housing", group: "Suburb", simulated: 52, survey: 43, people: 205 },
  { topic: "Housing", group: "Small town", simulated: 47, survey: 55, people: 150 },
  { topic: "Housing", group: "Rural", simulated: 44, survey: 38, people: 64 },
  { topic: "Cost of living", group: "City", simulated: 66, survey: 44, people: 260 },
  { topic: "Cost of living", group: "Suburb", simulated: 63, survey: 46, people: 230 },
  { topic: "Cost of living", group: "Small town", simulated: 59, survey: 41, people: 180 },
  { topic: "Cost of living", group: "Rural", simulated: 55, survey: 47, people: 145 },
  { topic: "Schools", group: "City", simulated: 59, survey: 54, people: 225 },
  { topic: "Schools", group: "Suburb", simulated: 60, survey: 66, people: 215 },
  { topic: "Schools", group: "Small town", simulated: 55, survey: 48, people: 165 },
  { topic: "Schools", group: "Rural", simulated: 51, survey: 38, people: 135 },
  { topic: "Environment", group: "City", simulated: 56, survey: 67, people: 245 },
  { topic: "Environment", group: "Suburb", simulated: 48, survey: 39, people: 200 },
  { topic: "Environment", group: "Small town", simulated: 41, survey: 24, people: 155 },
  { topic: "Environment", group: "Rural", simulated: 36, survey: 43, people: 120 },
];
export const accuracyResearch = {
  text: "In a study of three survey waves, AI-generated answers missed human survey results by 12.4 percentage points on average.",
  source: "Pew Research Center, 30 September 2026",
  url: "https://www.pewresearch.org/data-labs/2026/09/30/can-ai-stand-in-for-human-survey-takers-not-really/",
};
// Learning from surveys. Every number is invented, and so are the habits the demo learns to correct.
// `lean` is how far the simulation is off on average. `noise` is what no correction can remove.
export const learningTopics = [
  { name: "Public transport", lean: 7, noise: 4 },
  { name: "Health services", lean: -5, noise: 4 },
  { name: "Housing", lean: 8, noise: 5 },
  { name: "Cost of living", lean: 12, noise: 5 },
  { name: "Schools", lean: 3, noise: 4 },
  { name: "Environment", lean: 2, noise: 16 },
] as const;
export const learningStyles = [
  { name: "Clear plan", lean: -7 },
  { name: "Big promise", lean: 9 },
  { name: "Criticism", lean: 3 },
] as const;

// Sign-in demo. Three fictional people: nobody types a name, email or password.
export type DemoAccount = { id: string; name: string; role: string; can: string; canApprove: boolean };
export const demoAccounts: DemoAccount[] = [
  { id: "writer", name: "Alex (fictional)", role: "Writer", can: "Writes and tests messages. Can't approve them.", canApprove: false },
  { id: "approver", name: "Sam (fictional)", role: "Approver", can: "Checks sources and approves messages by name.", canApprove: true },
  { id: "manager", name: "Jo (fictional)", role: "Campaign manager", can: "Approves messages and verifies the campaign.", canApprove: true },
];
export const verificationChecks = [
  "The campaign is on the official register",
  "A named person is responsible for it",
  "The campaign accepts the rules every party follows",
];
export const demoParts = [
  { part: "AI", demo: "Scripted text patterns", real: "A real AI model, tested against real surveys" },
  { part: "Sign-in", demo: "Pick a fictional person", real: "Secure accounts with roles" },
  { part: "Database", demo: "Kept in this tab, gone when you reload", real: "Stored securely in the campaign's own region" },
  { part: "Surveys", demo: "Invented answers", real: "Real people who chose to take part" },
];

// Opt-in survey demo. Fixed shares keep small groups small, to show when results are hidden.
export const surveyShares = [
  { area: "City", share: 0.32 },
  { area: "Suburb", share: 0.3 },
  { area: "Small town", share: 0.23 },
  { area: "Rural", share: 0.15 },
] as const;
export const surveySizes = [200, 400, 800] as const;
export const surveyInvites = ["A link on the campaign website", "An email to people who signed up", "A QR code at public events"];

// The fictional manifesto. A missing cost or date is deliberate: the chatbot has to say so.
export type ManifestoSection = { key: string; title: string; page: number; match: RegExp; plan: string; cost?: string; when?: string; limit?: string };
export const manifesto: ManifestoSection[] = [
  { key: "buses", title: "Better buses", page: 2, match: /\b(bus|buses|transit|transport|travel|routes?)\b/i, plan: "We will add evening buses on 12 routes.", cost: "It costs $4 million a year, paid for by the transit bond.", when: "The new buses start by next summer.", limit: "Some road repairs will wait." },
  { key: "libraries", title: "Library hours", page: 3, match: /\b(library|libraries|books?|opening hours)\b/i, plan: "We will keep libraries open until 8pm two nights a week.", cost: "It costs $600,000 a year from the general budget.", limit: "Weekend hours stay the same." },
  { key: "housing", title: "Homes people can afford", page: 4, match: /\b(hous(e|es|ing)|homes?|rents?|affordable)\b/i, plan: "We will build 300 affordable homes on land the city already owns.", when: "Building takes four years.", limit: "Each site needs council approval first." },
  { key: "schools", title: "School repairs", page: 5, match: /\b(schools?|teachers?|class(es|room|rooms)?|education|roofs?)\b/i, plan: "We will repair the roofs of six schools, worst first.", cost: "It costs $9 million from the school repair fund.", when: "The first two are finished within a year." },
  { key: "health", title: "A new walk-in clinic", page: 6, match: /\b(health|clinics?|doctors?|nurses?|hospitals?)\b/i, plan: "We will open one walk-in clinic.", limit: "It depends on state funding we don't have yet." },
];
export const manifestoQuestions = ["What will you do about buses?", "How much will the new homes cost?", "When does the clinic open?", "What will you do about crime?"];

// Listening demo: weekly totals of questions people chose to send. Topics only, never people.
export type ListeningTopic = { topic: string; thisWeek: number; lastWeek: number; question: string };
export const listeningTopics: ListeningTopic[] = [
  { topic: "Housing", thisWeek: 412, lastWeek: 268, question: "How much will the new homes cost?" },
  { topic: "Public transport", thisWeek: 356, lastWeek: 371, question: "When do the new buses start?" },
  { topic: "Health services", thisWeek: 243, lastWeek: 190, question: "When does the clinic open?" },
  { topic: "Schools", thisWeek: 171, lastWeek: 166, question: "Which schools get repaired first?" },
  { topic: "Community safety", thisWeek: 128, lastWeek: 82, question: "What will you do about crime?" },
  { topic: "Libraries", thisWeek: 64, lastWeek: 71, question: "Which libraries open late?" },
  { topic: "Parks", thisWeek: 37, lastWeek: 29, question: "Will the parks be looked after?" },
];
export const listeningSources = ["Public meetings", "The campaign's question form", "Comments people added to opt-in surveys"];

// Volunteer tools demo.
export const volunteerShifts = [
  { id: "s1", name: "Town square stall", time: "Saturday morning", needed: 6, joined: 4 },
  { id: "s2", name: "Door conversations", time: "Sunday afternoon", needed: 10, joined: 5 },
  { id: "s3", name: "Phone line for questions", time: "Tuesday evening", needed: 4, joined: 4 },
];
export const conversationTopics = ["Public transport", "Housing", "Health services", "Schools", "Something else"];
