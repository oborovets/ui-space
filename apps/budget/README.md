# Family Budget (`apps/budget`)

A private, mobile-first, installable (PWA) family budget app. Next.js 16 (App Router), Postgres +
Drizzle, Better Auth (email and password, one account per family), next-intl (uk / en), dark mode.
All UI comes from `@org/ui` and `@org/ui-rhf`.

## Requirements

- Node 24 (`.nvmrc`) and pnpm 12.
- No Docker and no cloud account: the local database is [PGlite](https://pglite.dev) served over TCP.

## Setup

```bash
pnpm install                      # from the repo root
cd apps/budget
cp .env.example .env.local        # then set BETTER_AUTH_SECRET (openssl rand -base64 32)
pnpm dev                          # PGlite on :54320 + Next.js on :3001
```

In a second terminal, from `apps/budget`:

```bash
pnpm db:migrate                   # create the tables
pnpm db:seed                      # demo account, members, limits and ~150 transactions
```

Open <http://localhost:3001>. `pnpm dev` and the `db:*` scripts read `.env.local` (Next.js loads it
itself; `drizzle.config.ts` and the seed script load it explicitly). From the repo root you can run
`pnpm turbo run dev --filter=budget...`; keep the variables in `.env.local` so Turborepo's strict
environment mode does not hide them.

### Demo account

| Email               | Password    |
| ------------------- | ----------- |
| `demo@budget.local` | `demo12345` |

Re-running `pnpm db:seed` resets the demo family's members, limits and transactions with fresh data
(the logic lives in `server/db/demo.ts`, shared with the cron route below). Sign up creates a new family
with one member (your name) and the 21 default categories.

## Scripts

| Script                         | What it does                                                     |
| ------------------------------ | ---------------------------------------------------------------- |
| `pnpm dev`                     | PGlite server (`.pglite`, port 54320) + `next dev --port 3001`   |
| `pnpm dev:next`                | Only Next.js, for when `DATABASE_URL` points to another database |
| `pnpm db:server`               | Only the PGlite server                                           |
| `pnpm db:generate`             | Generate a migration from `server/db/schema.ts`                  |
| `pnpm db:migrate`              | Apply migrations (needs the database running)                    |
| `pnpm db:seed`                 | Seed the demo data                                               |
| `pnpm db:studio`               | Drizzle Studio                                                   |
| `pnpm build` / `pnpm start`    | Production build (`scripts/build.mjs`) and server (port 3001)    |
| `pnpm typecheck` / `pnpm lint` | Checks                                                           |

`next build` does not need a database or secrets: they are read lazily on first use.

## Environment

| Variable                      | Purpose                                                                                                     |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                | Postgres connection string                                                                                  |
| `DATABASE_POOL_MAX`           | Pool size: `1` with `pglite-server`, `10` for real Postgres                                                 |
| `BETTER_AUTH_SECRET`          | Session signing secret                                                                                      |
| `BETTER_AUTH_URL`             | Public base URL (default: `https://$VERCEL_PROJECT_PRODUCTION_URL` on Vercel, else `http://localhost:3001`) |
| `BETTER_AUTH_TRUSTED_ORIGINS` | Extra origins allowed to sign in, comma-separated (optional)                                                |
| `APP_TIME_ZONE`               | Time zone for "today" on the server (default `Europe/Kyiv`)                                                 |
| `DEMO_ENABLED`                | `true` shows "Try the demo" on the sign-in page (default off)                                               |
| `CRON_SECRET`                 | Bearer token for `/api/cron/*`; the routes return 404 if unset                                              |

## Opening the app from a phone (same Wi-Fi)

1. Find the Mac's LAN IP: `ipconfig getifaddr en0` (for example `192.168.0.104`).
2. Add it to `.env.local`: `BETTER_AUTH_TRUSTED_ORIGINS=http://192.168.0.104:3001`.
   This lets Better Auth accept sign-in from that origin and lets `next dev` serve its assets there
   (`allowedDevOrigins`).
3. Restart `pnpm dev` and open `http://192.168.0.104:3001` on the phone. Allow incoming connections for
   `node` if macOS asks.

Installing as a PWA needs HTTPS, so it does not work over a plain LAN IP.

## Switching to Neon or Supabase

The app uses `postgres` (postgres.js) with `prepare: false` everywhere, so moving to a hosted
Postgres only means changing the environment:

1. Set `DATABASE_URL` to the provider's connection string (for Supabase use the transaction pooler).
2. Set `DATABASE_POOL_MAX` to `10` (or whatever the provider recommends).
3. Run `pnpm db:migrate` against it, and use `pnpm dev:next` instead of `pnpm dev`.

Set `BETTER_AUTH_URL` to the deployed URL and use a strong `BETTER_AUTH_SECRET`.

## Deploying to Vercel

1. Import the repo in Vercel and set the project's **Root Directory** to `apps/budget`. `vercel.json`
   there pins the region (`fra1`) and registers the cron job.
2. Add **Neon** from the Vercel Marketplace (Storage tab) and connect it to the project. The
   integration injects `DATABASE_URL` (pooled; it also adds `DATABASE_URL_UNPOOLED` and `POSTGRES_*`
   aliases). If your integration only provides other names, create `DATABASE_URL` yourself and point it
   at the pooled connection string. `sslmode=require` in the URL works with postgres.js and drizzle-kit.
3. Set these environment variables (Production):

   | Variable             | Value                                                                                             |
   | -------------------- | ------------------------------------------------------------------------------------------------- |
   | `BETTER_AUTH_SECRET` | `openssl rand -base64 32`                                                                         |
   | `DATABASE_POOL_MAX`  | `1` to `3` for the Neon pooled URL (each serverless instance has its own pool; default `1`)       |
   | `CRON_SECRET`        | a long random string; Vercel sends it as `Authorization: Bearer ...`                              |
   | `DEMO_ENABLED`       | `true`                                                                                            |
   | `BETTER_AUTH_URL`    | optional; defaults to `https://$VERCEL_PROJECT_PRODUCTION_URL`. Set it when using a custom domain |

   `BETTER_AUTH_TRUSTED_ORIGINS` and `APP_TIME_ZONE` are optional.

4. **Migrations** run automatically: `pnpm build` runs `scripts/build.mjs`, which applies
   `drizzle-kit migrate` when `VERCEL_ENV=production` and then `next build`. Preview and local builds
   skip migrations and need no database.
5. **Demo reset:** the cron job calls `GET /api/cron/reset-demo` daily at 03:00 UTC, which recreates the
   demo family's members, limits and transactions (no other family is touched). After the first deploy
   run it once to create the demo account:

   ```bash
   curl -H "Authorization: Bearer $CRON_SECRET" https://<your-domain>/api/cron/reset-demo
   # {"ok":true,"transactions":NNN}
   ```

6. **pnpm version:** the root `package.json` pins `packageManager: pnpm@12.18.0`. Vercel picks pnpm from
   the lockfile and may install a different major than the pinned one; to honour `packageManager`, set
   `ENABLE_EXPERIMENTAL_COREPACK=1` in the project's environment variables.

## Notes

- **No email verification.** Sign-up signs the user in immediately and the address is never
  verified. Use an address you control; add a mail provider before exposing the app publicly.
- Money is stored as integer kopiykas. One account is one family, and every query is scoped by the
  family of the signed-in user.
- Installable as a PWA (manifest and generated icons). There is no service worker and no offline mode.
