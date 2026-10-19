# Assessment: "Working Optimisation Demo" brief

## Verdict
Yes, it makes sense and fits the current app well. Today every screen shows fixed sample data, and buttons like "Approve brief", "Send for approval" and "Run" only pop up a message. This brief turns those screens into a working demo loop without needing sign-in or live accounts.

## Points to settle before building
1. **Name**: the brief says "intotheopen" but the app is "CrowdMind". Keep CrowdMind, or rename everywhere?
2. **Sample brand**: it asks for a Nova Cola campaign. Add it as the main demo campaign next to the existing ones (Aurora, Volta and others), or replace them?
3. **Order of work**: the roadmap had sign-in and team workspaces next. This brief puts them on hold and saves demo changes in the browser instead. That's fine for showing cofounders, but changes won't sync between devices or people.
4. **Simulation honesty**: the scoring will be a fixed formula based on the creative's wording and the audience, not an AI. It must stay labelled "Simulated", which matches your existing rule.
5. **Scope**: around 12 steps plus three operating modes, an event log, a pause button and a reset button. That's a large single build. Doing it in two passes is safer: (a) brief, simulation, recommend, apply, new version, compare; (b) simulated launch metrics, autonomous/approval/manual modes, and reset.

## What would change (when you approve)
- One shared demo store that remembers campaigns, creatives, versions and events in the browser, with a Reset button
- A local scoring engine: relevance, brand fit, attention, stated intent and overall score, broken down by audience segment, with explanations
- Recommendations generated from the results, each with an Apply button that creates a new creative version
- A side-by-side comparison of versions showing point and percentage changes
- Simulated launch numbers, operating modes, an event log and an emergency pause
- Existing screens reused, not duplicated

## Technical notes
- State goes in a client-side store saved to browser storage. Seed data moves out of `sample-data.ts`, and AGENTS.md is updated to say so.
- The scoring uses a seeded random generator, so the same inputs always give the same results. Unit tests check that the scoring always gives the same answer and responds to wording changes, and that applying a change creates a new version.
