# Plan: Investor pitch deck for CrowdMind (in the app)

## What you get
A presentation at `/pitch`, in the CrowdMind look (dark graphite, signal green). Use arrow keys or swipe to move between slides. It has a fullscreen Present mode, a grid view of all slides, and a print view so you can save it as a PDF.

## Slides (about 12)
1. Title: CrowdMind. Test campaigns on a simulated crowd, then prove it on the real one.
2. Problem: creative testing is slow and expensive, and agencies guess before they spend
3. Solution: brief, then synthetic audience, then simulation, then governed launch, then real feedback
4. How it works: the 4-step loop, with Simulated, Research and Actual labels
5. Product: a screenshot of the Nova Cola optimisation loop (scores, recommendations, versions)
6. Trust and governance: three operating modes, approvals, emergency pause, audit log
7. Honesty principle: simulations are never shown as results, and predictions are checked against reality
8. Market: [TAM / SAM / SOM, to replace]
9. Business model: [pricing tiers, to replace]
10. Traction and roadmap: what is built now, plus next milestones. [Traction metrics, to replace]
11. Competition: a positioning comparison (categories only, no invented claims)
12. Team, and the ask: [Team names, to replace], [Raise amount and use of funds, to replace]

Every number is a clearly marked placeholder. Nothing is invented.

## Technical notes
- Slides are built at a fixed 1920x1080 size and scaled to fit the screen. They share a SlideLayout and a single list of slides, and the `--slide-*` tokens come from the existing theme.
- Routes: `/pitch` with `?slide=N` and `/pitch?print`. Each gets its own page title and description.
- The landing page gets a link to the deck. AGENTS.md gets a note about the deck structure.
