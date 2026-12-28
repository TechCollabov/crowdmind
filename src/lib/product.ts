import { prices } from "./market";
import { crowdExamples } from "./sample-data";

// What CrowdMind says about itself. The demo and the pitch deck both read from here, so they match.

export const loop = [
  { step: "Write", text: "Say it in plain words. Every factual claim needs a source.", to: "/app/campaigns" },
  { step: "Simulate", text: "See how 200 fictional undecided voters might react.", to: "/app/crowd" },
  { step: "Improve", text: "Hear the fair criticism, then fix the message.", to: "/app/stress-test" },
  { step: "Approve", text: "A named person approves everything before export.", to: "/app/approvals" },
  { step: "Check", text: "Ask real people who chose to take part.", to: "/app/surveys" },
  { step: "Learn", text: "Each survey shows where the simulation was wrong.", to: "/app/learning" },
] as const;

export const tools = [
  { name: "Opt-in survey", text: "Ask people who chose to take part. Small groups stay hidden.", to: "/app/surveys" },
  { name: "Ask the manifesto", text: "Answers with a page number, or says it doesn't know.", to: "/app/manifesto" },
  { name: "Listening", text: "What people ask about, by topic and never by person.", to: "/app/listening" },
  { name: "Volunteer tools", text: "Conversation guides and shifts. No notes on who said what.", to: "/app/volunteers" },
  { name: "No-ads mode", text: "Leaflet, email and town hall drafts for small budgets.", to: "/app/no-ads" },
  { name: "Roles and sign-in", text: "Writers write. Only a named approver can approve.", to: "/app/sign-in" },
] as const;

export const plans = [
  { name: "Local", price: prices.local, who: "State legislature and local races", what: "Crowd test, stress test, rewrites and source checks" },
  { name: "Campaign", price: prices.campaign, who: "Congress and statewide races", what: "More tests, a bigger team and named approval" },
  { name: "Team", price: prices.team, who: "Parties and agencies", what: "Up to 20 local campaigns in one place" },
] as const;

const campaignExample = crowdExamples.find((e) => e.label === "Specific plan")!.text;
/** Who it is for, in order. The example messages are fictional. */
export const audiences = [
  { name: "Campaigns and parties", when: "First", why: "They need to know what undecided voters still want answered.", example: campaignExample },
  { name: "Advocacy groups", when: "Later", why: "They explain an issue to the public all year, not just at elections.", example: "We support 300 affordable homes on land the city already owns. It costs $20 million over four years from the housing fund. Source: fictional housing report, page 3." },
  { name: "Trade associations and unions", when: "After that", why: "They explain what a policy would mean for their members and for everyone else.", example: "Our members repair school roofs. We back a plan to fix six schools this year for $9 million from the repair fund. Source: fictional school survey, page 2." },
] as const;

/**
 * Results of the live crowd demo shown in the deck: people out of 200 who moved closer to For or
 * Against. A test runs the demo and fails if these no longer match.
 */
export const crowdStory = {
  before: { label: "Attack message", gained: 9, lost: 73 },
  after: { label: "After the rewrite", gained: 64, lost: 6 },
} as const;
