# Hosting CrowdMind

Each legal region runs its own complete copy: app, database, files, sign-in,
backups, logs and keys. Nothing personal is shared between copies. All copies
use the same Docker image, and `CROWDMIND_REGION` says which one it is.

The product rules in `CLAUDE.md` are the same in every region. Never make them
a region setting.

## Free public demo (GitHub Pages)

`npm run build:pages` turns the demo into plain files in `dist/client`, with no
server. `.github/workflows/pages.yml` publishes them on every push to `main`.

To turn it on once: repository Settings, Pages, then set Source to
"GitHub Actions". The address is https://techcollabov.github.io/crowdmind/

It only suits the demo. Real AI, sign-in and a database need a server.

## United States

| Part | Where | Status |
|---|---|---|
| App | Render, Virginia (`render.yaml`) | Ready to create |
| Database, sign-in, files | Its own Supabase project, `us-east-1` | Not built yet |
| AI | Not chosen. Confirm where it processes data | Not built yet |

To create the app, open Render, choose New, then Blueprint, and pick this
repository. Render reads `render.yaml`, and after that deploys `main` when its
GitHub checks pass. The plan in the file is a paid one.

Until the database exists, this is the public demo with fictional data. Don't
let real campaigns or survey answers in yet.

## Run a copy yourself

```sh
docker build -t crowdmind .
docker run -p 3000:3000 -e CROWDMIND_REGION=us crowdmind
```

`/healthz` answers 200 with the region name. If the region is missing or
unknown it answers 503, so a wrongly set up copy never goes live.

## Add a region

1. Get legal advice for that country.
2. Add the region and its checklist to `src/lib/regions.ts`.
3. Copy the service in `render.yaml` and change its name, region and
   `CROWDMIND_REGION`. Render has five regions, so elsewhere use another
   container host or a server with Docker.
4. Create a new database there. Never reuse keys or copy data between regions.
