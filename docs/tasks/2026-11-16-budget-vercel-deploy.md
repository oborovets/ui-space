# Deploy apps/budget to Vercel (with a demo account)

**Status:** in development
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
