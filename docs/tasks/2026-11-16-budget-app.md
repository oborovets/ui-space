# Family budget app (apps/budget)

**Status:** done
**Request:** Family budget app: analytics dashboard with charts, income/expenses with the family member who owns each transaction. One account per family, members list, default + custom categories, single UAH wallet, monthly limits with warnings, mobile-first, uk/en switcher. Decide technical questions with recommended options; nothing deployed.

---

## 2026-11-16 — Planned (planner)
- Full spec: `docs/tasks/2026-11-16-budget-app.spec.md` (D1–D19 decisions, schema, pages, 5 ordered steps).
- Stack: Next 16.4.6, Postgres via postgres.js 3.4 + Drizzle 0.45, local PGlite over TCP (no Docker/cloud), Better Auth 1.7 (email+password), next-intl 4.15 cookie locale, cookie theme without next-themes.
- Mobile bottom nav / desktop sidebar; transactions grouped by day; limits ≥80% warning, ≥100% exceeded; dev on port 3001.
- Open questions: none (decided by planner per user's instruction).
- Waits for library wave 5 (Sheet, AmountField, DatePicker, Chart) to be committed; branch `feat/budget-app` from it.

## 2026-11-16 — Started
- Library wave committed (6a26e2d); branch `feat/budget-app` created. Developer runs step by step (steps 1–5), one commit each.

## 2026-11-16 — Step 1 implemented (developer)
- Scaffold: config, full Drizzle schema + first migration, Better Auth (email+password), proxy, next-intl cookie locale, theme cookie, app shell (bottom nav / sidebar), placeholder pages, seed (demo@budget.local / demo12345).
- Deviations: allowBuilds += @parcel/watcher, @swc/core (install failed without); `getAppTimeZone()` so build needs no env; `agentRules: false`; extra message keys; Add buttons link to /transactions until step 3.
- Checks pass (typecheck, lint, lint:root, format, build without env); HTTP checks: redirect, sign-up seeds 1 member + 21 categories, sign-in, dark cookie. Browser layout not yet checked.
- Commit: d5db1f5

## 2026-11-16 — Step 2 implemented (developer)
- Settings: members (archive instead of delete when used, last-member guard), categories (custom + archive), limits (total + per category upsert), language radio, theme switcher, sign out; seed limits.
- Deviations: no confirm for archiving (reversible); server errors in a mounted alert region; CategoryIcon via createElement (lint).
- Checks pass; pages 200 with seeded data, locale cookie switches text. UI mutations not exercised yet → browser pass after step 3.
- Commit: 520a5ef

## 2026-11-16 — Step 3 implemented (developer)
- Transactions: day-grouped list with day totals, URL filters (type/category/member/period) with chips, pagination (50), add/edit Sheet (bottom <768px, right ≥768px) from nav Add buttons, delete via ConfirmDialog, limit-crossing detection on save.
- Seed: 152 deterministic transactions over 6 months; current month dining 114% (exceeded), transport 85% (warning).
- Deviations: period filter optional with "All"; PeriodSelect controlled (no separate Apply); day totals per page.
- Checks pass; list/filters/pagination verified via curl. Sheet, toasts and ConfirmDialog not yet run in a browser.
- Commit: 7ec6e5e

## 2026-11-16 — Browser check after step 3 (main session)
- Verified at 375px: sign-in, bottom nav, add sheet, AmountField/DatePicker, save + limit toast, list grouped by day, delete via ConfirmDialog, language and theme switch.
- Fixed: transaction save failed (server re-parsed client output with `note: null`; schema now nullable). Borders rendered `currentColor` (no base rule): added `border-color` base layer to both apps, documented in ui README/AGENTS (+ patch changeset).
- Polish queued for later steps: toast covers bottom nav; en money shows "UAH" (use narrowSymbol); category names truncate early; `<title>` suffix not translated; stable order within a day.

## 2026-11-16 — Step 4 implemented (developer) + browser check
- Dashboard: URL period filter, 4 KPI cards, donut (with visible list), income/expense bars, by-member bars, balance area (sr-only tables), limit Alerts + progress rows, recent list, EmptyState.
- Polish: toast offset above bottom nav, `narrowSymbol` currency, 2-line category names, stable `id` tiebreaker, translated title suffix; lint fix in my note transform.
- Browser at 375px: KPIs, alerts (dining 114%, transport 85%) and all 4 charts render. Minor left for step 5: balance KPI wraps "₴" to a new line; chart tooltip label and value touch.
- Commit: e23537a

## 2026-11-16 — Step 5 implemented (developer)
- PWA: manifest, generated icons (192/512/maskable, apple-icon, svg), appleWebApp metadata; README with setup, demo account, DB switch; `budget` launch config.
- a11y/i18n pass: breadcrumb label, translated placeholders; KPI amounts nowrap.
- Main session: fixed the tooltip spacing in the library (`gap-4`, patch changeset) instead of the app-side selector workaround.
- Root typecheck, lint, format, build pass. Not verified: Lighthouse/installability, mutation flows for members/categories/limits through the UI, desktop sidebar visually.

## 2026-11-16 — Done
- Acceptance criteria met: yes, except the browser-only checks listed above.
- Commit: dc0d944
