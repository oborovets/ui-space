# Release plumbing and CI

**Status:** done
**Request:** Set up coordinated versioning for @org/ui and @org/ui-rhf, CI checks on every PR (incl. Storybook a11y), and cut 0.1.0 for both packages.

---

## 2026-11-15 — Planned (planner)
- Goal: Changesets 3 (`fixed` group ui + ui-rhf, generated changelogs, `access: restricted`, no publish yet), GitHub Actions CI (typecheck/lint/format/build/check:package/changeset status + build-storybook + `check:stories`), release workflow opening Version PR, cut 0.1.0 (changelog conversion + local tags).
- a11y: `@storybook/addon-vitest` + Vitest 5 browser mode (Playwright Chromium) via `check:stories` — smoke check, no `*.test.ts`.
- Open questions: raise dev Node to 24 (Changesets 3 / Vitest 5 / tsdown need 22.18+; Changesets 2 forces 0.x peer-dependent to 1.0.0); OK to download Playwright Chromium (~150 MB) locally.

## 2026-11-15 — Questions answered
- Node 24 for the dev toolchain: yes (Changesets 3 path).
- Playwright Chromium download: no — `check:stories` runs in CI only; local a11y run and gate probe skipped.

## 2026-11-15 — Implemented (developer)
- Added `.changeset/` (config: fixed group, restricted, generated changelog; README), `.github/workflows/{ci,release}.yml`, `packages/*/vitest.config.ts` (addon-vitest browser mode), `check:stories` / `build-storybook` / `version-packages` / `release` scripts, `@changesets/cli` + Vitest 5 + Playwright devDeps; `.nvmrc` 24; SPEC §2/§7/§10/§11/§13; README.
- 0.1.0 cut: both CHANGELOGs → `# @org/<name>` / `## 0.1.0`.
- Deviations: `.changeset/README.md` written from memory (node_modules read denied) — reviewed, fine.
- Node 24: install + frozen re-run, tsc, lint, format, build, check:package, build-storybook pass; probe `@org/ui: minor` → both 0.2.0. `check:stories` not run locally (no Chromium, by user choice) — CI only.

## 2026-11-15 — Done
- Acceptance criteria met except local `check:stories` / gate probe (CI only, user choice).
- Commits: d99d0d3 (setup), 6963dc9 (0.1.0) on `chore/release-ci`; local tags `@org/ui@0.1.0`, `@org/ui-rhf@0.1.0` on 6963dc9.
