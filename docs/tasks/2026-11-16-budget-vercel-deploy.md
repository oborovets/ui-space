# Deploy apps/budget to Vercel (with a demo account)

**Status:** done
**Request:** Deploy the budget app to Vercel. A demo account is needed for showing the app to people.

---

## 2026-11-16 — Planned (main session; decisions taken per user's "pick recommended" rule, no planner run)
- Deploy via Vercel CLI (logged in as the user; no git remote). Root Directory `apps/budget`, region fra1, Neon Postgres (eu-central) via Vercel Marketplace (user accepts terms).
- Migrations run during the production build (`VERCEL_ENV=production`); build without DB still works elsewhere.
- Demo: `resetDemoFamily()` shared by `db:seed` and a Vercel Cron route (daily, `CRON_SECRET`); "Try the demo" button on sign-in (`DEMO_ENABLED`).
- Better Auth trusted origins include the production URL; sign-up stays open.

## 2026-11-16 — Implemented (developer)
- `server/db/demo.ts` `resetDemoFamily()` shared by `db:seed` and `GET /api/cron/reset-demo` (bearer `CRON_SECRET`, 404 when unset); `vercel.json` (fra1, daily 03:00 UTC cron); proxy skips `/api/cron`.
- Sign-in "Try the demo" button + `signInDemoAction` behind `DEMO_ENABLED`; `scripts/build.mjs` runs `drizzle-kit migrate` only when `VERCEL_ENV=production`.
- Base URL falls back to `https://$VERCEL_PROJECT_PRODUCTION_URL`; trustedOrigins include it. README "Deploying to Vercel".
- Checks pass; locally: seed twice, cron 200/401/401, demo button rendered. Reset keeps the demo user, recreates members/limits/transactions.
- Commit: 96583df

## 2026-11-16 — Vercel project created (main session)
- Project `family-budget` (scope orests-projects) via `vercel api` with rootDirectory `apps/budget`, framework nextjs; repo root linked (`.vercel/`, root `.env.local` OIDC token — both gitignored).
- Production env: DEMO_ENABLED, DATABASE_POOL_MAX=1, ENABLE_EXPERIMENTAL_COREPACK=1, BETTER_AUTH_SECRET, CRON_SECRET (generated locally, never printed).
- Waiting for the user to add Neon Postgres (Frankfurt) via Storage — needs terms acceptance.

## 2026-11-16 — Deployed (main session)
- User connected Neon via the Vercel site (DATABASE_URL present for Production/Preview). Added `.vercelignore` (no .env*, .pglite, build output) — 6dd96e3.
- `vercel deploy --prod`: READY at https://family-budget-sigma-indol.vercel.app (fra1). Migrations ran in the build; first demo reset via cron route → 152 transactions; unauthenticated cron → 401.
- Browser: dashboard with demo data, desktop sidebar renders.

## 2026-11-16 — Done
- Acceptance criteria met: yes. Branch not yet merged into main.

## 2026-11-16 — Deployed (main session)
- User added Neon via the Vercel site; `DATABASE_URL` present. Added `.vercelignore` (6dd96e3) so `.env*`, `.pglite`, build output are never uploaded.
- `vercel deploy --prod`: build applied migrations ("migrations applied successfully"); production URL https://family-budget-sigma-indol.vercel.app.
- First demo reset via cron route: 200, 152 transactions. Browser: "Try the demo" signs in; dashboard KPIs, limit alerts and transactions match the local seed.
- Seen once: the very first dashboard render after demo sign-in showed zeros (cold start); not reproduced on reload or second sign-in.

## 2026-11-16 — Done
- Acceptance criteria met: yes
