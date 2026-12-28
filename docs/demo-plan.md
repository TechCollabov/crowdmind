# Demo plan

Goal: a two-minute investor demo.

> Type a message → watch the crowd move → ask one voter why → let the opponent
> attack it → fix it → compare with survey results.

Build without an API key first, using a seeded, repeatable demo engine. The
same input must always give the same result. Keep the engine in `src/lib`
behind a small interface so real AI can replace it later, and unit test it.

## 1. One story
Update the landing page, workspace, pitch deck and README to describe honest,
group-level message testing for undecided voters. Remove the old marketing
vision and "not a tool for political persuasion". Keep the trust page and limits.

## 2. Live crowd (`/app/crowd`)
- 200 dots, each a fictional persona: age band, job type, area type, top issue,
  leaning, reason for being undecided.
- Enter a message and dots move between Against, Unsure and For.
- Click a dot to see its reaction, objection, question and trust level.
- Show before and after totals, including people lost, with an uncertainty range.
- Vary reactions within each persona type to avoid stereotypes.
- Works by keyboard and on mobile, respects reduced motion, and does not rely
  on colour alone.

## 3. Message heatmap
Up to 5 messages down the side, broad groups across the top. Show the size of
the simulated shift in each cell and mark unclear results "No clear effect".

## 4. Ask the crowd
Chat with a simulated voter about the message they just saw. Use scripted demo
answers until real AI is connected, and say so on screen.

## 5. Opponent stress test
Show the strongest fair criticisms of the message, flag claims without a
source, and offer a rewrite that can be tested again.

## 6. Prediction vs reality
Chart simulated and survey results side by side with average error by topic
and group. Always show misses. Label it "Demo data" until real surveys exist.

## 7. Learning from surveys (`/app/learning`)
Add invented surveys and watch the simulation correct itself. Measure accuracy
on surveys the correction never sees, always show the biggest miss, and keep
one topic that stays unreliable. Label it "Demo data".

## 8. Campaign tools, as mock-ups
All simulated in the browser and labelled "Demo data". Nothing is sent or stored.
- `/app/surveys`: opt-in survey with consent first, invented answers, and groups
  under 100 people hidden.
- `/app/manifesto`: chatbot labelled as AI that only answers from a fictional
  manifesto, with the page number, and says when it doesn't know.
- `/app/listening`: questions by topic, never by person.
- `/app/volunteers`: conversation guide, shifts and a topic tally with no names.
- `/app/no-ads`: free-to-place drafts, and no paid format on the export page.
- `/app/sign-in`: three fictional people with roles, and campaign verification.

## 9. Keep the demo and the deck in step
The six steps, tools, plans, audiences and the crowd results shown in the deck
live in `src/lib/product.ts` and `src/lib/market.ts`. `/app/plans` shows the
plans and who they're for. `src/test/product.test.tsx` fails if the demo and the
deck stop matching.

## Later
The real versions: real AI, secure sign-in and database, and real opt-in surveys.

Why accuracy matters: Pew Research Center (30 September 2026) found an average
12.4-point gap between AI and human survey answers.
