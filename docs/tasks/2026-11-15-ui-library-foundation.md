# UI component library foundation (shadcn) + first components

**Status:** done
**Request:** Create a common UI component library on top of shadcn (no RHF binding yet), with CHANGELOG.md, SPEC.md with rules, high code quality and a strict lint setup. First components: Button, Chip, TextField, Select, Checkbox.

---

## 2026-11-15 — Planned (planner)
- Goal: pnpm workspace with `packages/ui` (React 19, shadcn new-york-v4 via `radix-ui`, Tailwind v4, cva, tsdown build, Storybook 10 + a11y) and 5 components: Button, Chip, TextField, Select, Checkbox.
- Tooling: ESLint 9 flat (typescript-eslint strictTypeChecked + react + hooks + jsx-a11y strict + import-x + prettier + Airbnb-inspired rules) instead of eslint-config-airbnb (eslintrc-only, no TS). TS pinned ~5.9.
- Docs: root `SPEC.md` (rules), `packages/ui/CHANGELOG.md` (Keep a Changelog), READMEs.
- Open questions: npm registry (global CodeArtifact token expired → E401), package name (`@org/ui` placeholder), React 18 support (default: 19 only).

## 2026-11-15 — Questions answered
- Registry: public npmjs via project-local `.npmrc` (global CodeArtifact config untouched).
- Package name: `@org/ui` (future `@org/ui-rhf`).
- React: 19 only (ref as prop, no forwardRef).

## 2026-11-15 — Implemented (developer)
- Created pnpm workspace root (configs, `SPEC.md`, `README.md`) and `packages/ui` (5 components + stories, vendored shadcn primitives, internal `field/`, `styles.css`, tsdown build, Storybook 10).
- Deviations: pnpm needs `NPM_CONFIG_USERCONFIG=/dev/null` (global CodeArtifact 401 on `packageManager` resolution); `allowBuilds` for esbuild; attw excludes `./styles.css`; checkbox primitive renders Check/Minus icons; destructive variants keep upstream `text-white`.
- Prettier had reformatted `CLAUDE.md` → restored by main session, `CLAUDE.md` added to `.prettierignore`.
- tsc: pass · lint: pass · format:check: pass · build + check:package + build-storybook: pass (per developer).

## 2026-11-15 — Follow-up fix (main session)
- Indeterminate checkbox was unfilled (only `data-[state=checked]` styled) → added `data-[state=indeterminate]` fill to `primitives/checkbox.tsx`.
- Browser check in Storybook: stories render (light/dark), label click focuses input, error → `aria-invalid` + `aria-describedby`, loading Button disabled + `aria-busy`, Select keyboard open/select, Checkbox Space toggle, controlled Select reset shows placeholder, NativeForm submits `email/fruit/terms`.
- Not verified: `dist/` contents (reads denied), a11y addon panel per story (automated axe run blocked).

## 2026-11-15 — Done
- Acceptance criteria met except: dist contents and per-story a11y panel not verified by main session (see above).
- Commit: 34ed78b on `feat/ui-library-foundation`.
