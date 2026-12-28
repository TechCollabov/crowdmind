@AGENTS.md

# CrowdMind

Honest message testing for verified political campaigns. A campaign writes a
message, sees how simulated groups of undecided voters might react, improves
it, then checks the result with real people in opt-in surveys.

Read `docs/demo-plan.md` before building features. Work through its steps in order.

## State of the project
- Front-end prototype only: TanStack Start, React 19, Tailwind 4, shadcn/ui, Recharts.
- No AI, database, login or real survey data is connected. All numbers are fictional.
- The current workspace copy and `README.md` describe older versions of the
  product. Step 1 of the plan fixes this. Where they conflict, this file wins.

## Product rules
These apply to every party, viewpoint and country. Do not add a setting that turns them off.
- Work with broad groups and fictional personas. Never build a profile of a
  real person, import bought personal data or voter files, or score how
  persuadable an individual is.
- No targeting by inferred sensitive traits such as religion, ethnicity,
  health or sexuality.
- No false voting information, voter discouragement, impersonation, invented
  quotes or endorsements, deepfakes, bots, fake accounts or auto-posting.
- Factual claims need a source. A named person approves everything before
  export, with a funder line and an AI disclosure.
- Label simulated output "Simulated" (use `Prov` in `src/components/kit.tsx`)
  and invented figures "Demo data". Show uncertainty. Never claim to predict votes.
- Real-data results are shown by group, minimum group size 100.

## Commands
- `npm install --legacy-peer-deps`
- `npm run dev`, `npm test`, `npm run build`, `npx tsc --noEmit`

Run the type check, tests and build before each commit. Add new workspace
pages to `src/test/app-pages.test.tsx`.

## Safety
The repository is public. Never commit API keys, `.env` files or real survey
data. AI calls must run on the server, with the key in an environment variable.
