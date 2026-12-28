# CrowdMind

Honest message testing for political campaigns.

Write a message, see how simulated groups of undecided voters might react,
improve it, then check the result with real people in opt-in surveys.

## Where it stands

This is a front-end demo. No AI, database, real sign-in or survey data is
connected, and every number is fictional. Simulated output is labelled "Simulated", and
CrowdMind never claims to predict votes.

- `/` is the landing page
- `/app` is the workspace
- `/pitch` is the investor deck

The build plan is in [docs/demo-plan.md](docs/demo-plan.md).

Hosting, regions and the US setup are in [docs/deployment.md](docs/deployment.md).

## Rules for every party and viewpoint

- Broad groups and fictional personas only. No profiles of real people, voter
  files or scores for how persuadable someone is.
- No targeting by inferred sensitive traits such as religion, ethnicity, health
  or sexuality.
- No false voting information, voter discouragement, impersonation, invented
  quotes or endorsements, deepfakes, bots, fake accounts or auto-posting.
- Factual claims need a source. A named person approves everything before
  export, with a funder line and an AI disclosure.
- Real survey results are shown by group, with at least 100 people in each.

These are the product's rules. The demo illustrates them but does not securely
enforce them yet.

## About this project

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://auto-marketing-magic-99.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/0fe89b1d-c781-484f-8c42-f3d04ccf4ada).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm install --legacy-peer-deps
npm run dev
```

Before committing, run:

```sh
npx tsc --noEmit
npm test
npm run build
```
