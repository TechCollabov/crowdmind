<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Authenticated-style app pages live under the `/app` layout route (`src/routes/app.tsx`); `/` is the public landing page. Why: keeps the console shell separate from marketing.
- Sample data lives only in `src/lib/sample-data.ts` until real features replace it. Why: one place to swap out when Cloud/integrations land.
- Provenance badges (`Prov` in `src/components/kit.tsx`) must mark every finding as simulated, research or actual. Why: core product honesty requirement.
- The investor deck lives at `/pitch`; slides are components in `src/components/pitch/slides.tsx` rendered at 1920x1080 and scaled, with `.slide-*` type classes in styles.css. Why: one registry and one scaling system for all deck views (editor, grid, print).
