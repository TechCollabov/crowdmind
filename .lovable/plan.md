# Plan: Working optimisation demo for CrowdMind

## Decisions
- Name stays **CrowdMind**.
- **Nova Cola** is added as the main demo campaign. Aurora, Volta and the other existing campaigns stay.
- No sign-in and no team workspaces. Demo changes are saved in the browser, and a Reset button restores the original demo.
- Scoring is a fixed, repeatable formula, always labelled "Simulated".
- Built in two passes.

## Pass 1: the core loop
- Nova Cola campaign with a brief, 4 creatives, 4 or more audience segments, starting results and version history
- Pick creatives and segments, run a simulation, and get scores for relevance, brand fit, attention, stated intent and overall, broken down by segment, with an explanation of strengths and weaknesses
- At least 3 recommendations. Each one gives the change, the reason, the segment it targets, the metric it aims to improve, the expected direction and its limitations
- Apply a recommendation: this edits the creative into a new version, keeps the original, logs the change, and lets you run the simulation again
- Compare versions, with point and percentage changes

## Pass 2: launch and the agent
- Simulated launch with consistent numbers: impressions, clicks, click rate, conversions, spend and cost per conversion. Nothing is published and no money is spent.
- Three operating modes:
  - Autonomous: the agent applies changes on its own
  - Approval required: the agent waits for you to approve or reject
  - Manual: the agent only recommends
- Event log, an emergency pause button, and Reset demo
- Then a second optimisation cycle, and an end-to-end check in the browser

## Technical notes
- A client-side store saved to browser storage. Seed data lives in `sample-data.ts`, and AGENTS.md is updated to cover the store.
- Seeded, deterministic scoring that looks at the creative's text and the audience's attributes. Unit tests cover:
  - the same inputs always give the same results
  - a wording change shifts the right scores
  - Apply creates a new version and keeps the old one
  - Reset restores the starting state
- Existing pages are reused: campaigns, simulations, creatives, recommendations, performance, approvals and audit.
- Roadmap: sign-in and team workspaces come out of the next steps, and the demo loop is added.
