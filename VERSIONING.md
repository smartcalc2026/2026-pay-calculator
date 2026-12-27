# Calculator versions

## Canonical starting point

- The approved 2026 source baseline is GitHub `origin/main` at `68dd5cd8808399e9336a04426a3a58e0b1d3eaf1`.
- The 2027-only review branch is `codex/salary-2027-only`, based on that exact commit.
- Keep the approved 2026 screen and its default annual input at `/salary/`.
- The 2027 calculator is a separate entry point at `/salary-2027/`; it has no public year selector and defaults to monthly pay and 2027 rules.

## Retained 2026 capability in the 2027 version

`salary-2027/data/` keeps the 2026 tax table and payroll rules alongside the 2027 rules. The 2027 calculator period is controlled by `calculationYear` in `salary-2027/data/app-config.js`. Setting it to `2026` reactivates the retained 2026 calculation path and 2026 guidance; the normal 2026 product remains available at `/salary/` as well.

Do not delete or replace the 2026 data files when updating 2027. Add later official periods as separate manifest entries with non-overlapping dates. Update `VERSIONING.md` with the starting commit and deployment URL whenever the version baseline changes.

## Blog visibility and hosting plan

- Publish the `/salary-2027/` calculator from the blog as soon as its preparation and review are complete. It may be made available before 2027 begins.
- Keep the 2026 calculator's blog entry public until early 2027, then make that blog entry private.
- Making the 2026 blog entry private does not retire the Vercel route. Keep `/salary/`, its source, and its 2026 data available unless a separate decision is made to remove or change the Vercel service.
- Vercel service removal, route changes, and any root redirect change are separate work to review later. Do not infer them from the blog privacy change.
