# Calculator versions

## Canonical starting point

- The approved 2026 source baseline is GitHub `origin/main` at `68dd5cd8808399e9336a04426a3a58e0b1d3eaf1`.
- The 2027 work starts from that exact commit on branch `codex/salary-2027-split`.
- Keep the approved 2026 screen and its default annual input at `/salary/`.
- The 2027 calculator is a separate entry point at `/salary-2027/`; it has no public year selector and defaults to monthly pay and 2027 rules.

## Retained 2026 capability in the 2027 version

`salary-2027/data/` keeps the 2026 tax table and payroll rules alongside the 2027 rules. The 2027 calculator period is controlled by `calculationYear` in `salary-2027/data/app-config.js`. Setting it to `2026` reactivates the retained 2026 calculation path and 2026 guidance; the normal 2026 product remains available at `/salary/` as well.

Do not delete or replace the 2026 data files when updating 2027. Add later official periods as separate manifest entries with non-overlapping dates. Update `VERSIONING.md` with the starting commit and deployment URL whenever the version baseline changes.

## Retirement plan

Keep `/salary/` as the 2026 calculator through its planned retirement in early March 2027. At retirement, change the root landing redirect to `/salary-2027/` and leave the 2026 files and route in the repository so they can be restored.
