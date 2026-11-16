# Turborepo + apps/portfolio

**Status:** done
**Request:** Add Turborepo and an `apps/portfolio` Next.js app wired to `@org/ui`, adjust Changesets and CI, so the monorepo can host 3–4 separately deployed apps. Explain first why Turborepo.

---

## 2026-11-16 — Planned (planner)
- Goal: turbo 2.11.11 task graph (build/typecheck/lint depend on ^build), apps/portfolio on Next 16.4.6 + Tailwind 4.3.5 consuming library dist (no tsconfig paths, no transpilePackages).
- Files: root package.json, turbo.json, pnpm-workspace.yaml (apps/*, catalog), eslint.config.js (@next/eslint-plugin-next), .changeset/config.json, ci.yml (--affected on PRs), .gitignore/.prettierignore, .claude/skills/org-ui, .claude/launch.json, README, SPEC §14, lib package.json lint scripts.
- Open questions: catalog scope (app-only vs all); CLAUDE.md typecheck command.

## 2026-11-16 — Questions answered
- Catalog: only the new app uses `catalog:`; libraries/root unchanged.
- CLAUDE.md: left unchanged; report notes `pnpm typecheck` covers apps.

## 2026-11-16 — Implemented (developer)
- Added turbo.json, apps/portfolio (Next 16.4.6, Server Component page with Card/Badge/Button), catalog, Next ESLint block, privatePackages, CI `--affected`, root org-ui skill, launch config, README/SPEC §14.
- Deviations: CJS default import of the Next plugin with a targeted eslint-disable; absolute `rootDir` for next settings; no allowBuilds/env changes needed.
- All criteria pass: FULL TURBO on rebuild, typecheck/lint/format, check:package, dev server renders with tokens, clean-dist typecheck, check:stories 182/182 + 4/4.

## 2026-11-16 — Done
- Acceptance criteria met: yes. Main session added an empty changeset (library package.json got a `lint` script).
- Commit: 3f311c3
