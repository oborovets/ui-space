## Goal
Create a new private app, `apps/budget`. It is a mobile-first, PWA-installable family budget app on Next 16 (App Router), Postgres + Drizzle, Better Auth (email and password, one account per family), next-intl (uk/en) and dark mode. All UI comes from `@org/ui` / `@org/ui-rhf`. It runs fully locally with no cloud accounts and no Docker.

## Open questions
None that block the work. Everything is settled under Decisions.

## Decisions (with reasons)

| # | Decision | Why |
|---|---|---|
| D1 | **DB driver:** `postgres` (postgres.js) `^3.4.9` in every environment, through `DATABASE_URL`. | Same driver in dev and prod, so moving to Neon or Supabase only means changing `DATABASE_URL`. `prepare: false` is always on: pglite-server and Supabase's transaction pooler both need it. postgres 4.x came out on 2026-10-29 and drizzle-orm 0.45 tests against `^3`, so stay on 3. |
| D2 | **Local DB:** PGlite served over TCP by `@electric-sql/pglite-socket` (`pglite-server`), with data in `apps/budget/.pglite`. | No Docker, no cloud account, real Postgres 17 semantics. `drizzle-kit`, the seed script and `next dev` all connect to it like a normal Postgres. The built-in multiplexer (`--max-connections`) allows several clients. The in-process `drizzle-orm/pglite` driver was rejected: it locks the data directory, so migrate, seed and dev cannot run at the same time. Fallback: any local Postgres (Postgres.app or brew) works by changing `DATABASE_URL` only. |
| D3 | **ORM:** `drizzle-orm ^0.45.4` / `drizzle-kit ^0.31.11`, the stable `latest` tag. | 1.0 is still an RC. better-auth 1.7.25 has peer `drizzle-orm ^0.45.2`. |
| D4 | **Auth:** `better-auth ^1.7.25`, drizzle adapter from `better-auth/adapters/drizzle`, and the `nextCookies()` plugin placed last. | Its peer range includes `next ^16`. Better Auth was preferred over Auth.js because Auth.js credentials have no first-class email/password sign-up or session table. Sign-in, sign-up and sign-out run as **server actions** that call `auth.api.*`. The route handler `/api/auth/[...all]` is still mounted. There is no email verification in the MVP; document it in the app README. |
| D5 | **Route protection:** Next 16 `proxy.ts` (renamed from middleware) with a named export `proxy`. It only does the optimistic cookie check `getSessionCookie` from `better-auth/cookies`. | Real validation happens in `requireFamily()`, which every `(app)` layout, page and server action calls. This follows Next's recommendation that proxy checks stay optimistic. |
| D6 | **i18n:** `next-intl ^4.15.1` **without i18n routing**. Locale comes from the cookie `NEXT_LOCALE`, then the `Accept-Language` match, then `uk`. | All pages are behind auth and there is no SEO need, so URL prefixes add nothing. Messages are **TS modules** (`messages/en.ts`, `messages/uk.ts: typeof en`), so tsc catches missing or extra keys in uk. |
| D7 | **Theme:** no next-themes. Cookie `theme` = `light\|dark\|system` (default `system`). The root layout (a Server Component) puts `dark` on `<html>` for an explicit dark choice and adds a ~6-line inline `<script>` in `<head>` that resolves `system` before paint. A client `ThemeSync` follows `matchMedia` changes. | No flash, no dependency, and it avoids the React 19 "script tag rendered in client component" warning that next-themes triggers. The Toaster follows `.dark` automatically. |
| D8 | **Navigation:** mobile (<768px) uses a fixed **bottom nav** (Dashboard, Transactions, a large centre "Add" button, Settings). Desktop (md+) uses a left sidebar (w-60) with the same links and an "Add transaction" button. | The add form is a **Sheet**: `side="bottom"` on mobile, `side="right"` on md+, picked with `useMediaQuery`. |
| D9 | **Transactions list:** one list grouped by day at every width. No DataTable. Pagination is 50 per page via `?page=`. | One implementation, mobile-first. A DataTable adds little here. |
| D10 | **Money:** integer kopiykas. Single amounts are `integer` (max 100,000,000 = 1M UAH); SQL sums are cast `::bigint` and converted with `Number()` in TS. Formatting uses `Intl.NumberFormat(uk-UA\|en-US, {style:'currency', currency:'UAH'})`. | |
| D11 | **Dates:** `date` columns in `mode:'string'` (`YYYY-MM-DD`). Formatting uses `Intl.DateTimeFormat(..., {timeZone:'UTC'})` on `new Date(iso+'T00:00:00Z')`. "Today" on the server uses `APP_TIME_ZONE` (default `Europe/Kyiv`); in forms the browser's local date is used. | |
| D12 | **Limits:** monthly and the same every month (no per-month history). A `budget_limits` row with `categoryId = null` is the total limit. Thresholds: ≥80% warning, ≥100% exceeded. Status is shown for the selected month if the period is one month, otherwise for the current month. | |
| D13 | **Revalidation:** every mutation calls `revalidatePath('/', 'layout')`. | The app layout loads members and categories, all pages are dynamic and the app is small. `cacheComponents` stays off. |
| D14 | **Lazy init:** `getDb()` and `getAuth()` are memoised factories and env is validated on first use. | `next build` (including CI without `.env.local`) must not need a DB or secret. |
| D15 | **Schema files:** shared zod schemas are **factories** `xSchema(msg = identity)`. The client passes `(k) => t(k)` from `useTranslations('validation')`; the server uses message keys. | One schema, translated errors. |
| D16 | **Seed:** inserts the user and credential account directly, using `hashPassword` from `better-auth/crypto`, then calls the shared `bootstrapFamily()`. It does not import `server/auth.ts`, `next/*` or `server-only`, so it runs under `tsx`. | |
| D17 | **Fonts:** system font stack, no `next/font/google`. | Works fully offline. |
| D18 | **Ports:** budget dev runs on **3001** (portfolio uses 3000) and pglite on **54320**. | |
| D19 | **Branch:** `feat/budget-app`, with one commit per step below. | |

## Context
- Next **16.4.6** (App Router; `proxy.ts`; async `cookies()`, `headers()`, `params` and `searchParams`; global `PageProps<'/route'>`, `LayoutProps`, `RouteContext` from `next typegen`). React 19.3 (catalog), TS ~5.9.3, Tailwind 4.3.5 (catalog), Node ≥24.11 (`.nvmrc` 24).
- Template to copy: `/Users/o.borovets/Desktop/N/claude_info/apps/portfolio/`.
  - `package.json`: scripts `typecheck: "next typegen && tsc --noEmit"`, `lint: "eslint . --max-warnings 0"`.
  - Also copy `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `app/globals.css` and `app/layout.tsx`, which mounts `<Toaster/>` inside `<body>`.
- Rules: `/Users/o.borovets/Desktop/N/claude_info/SPEC.md` §14.
  - Import only `@org/ui`, `@org/ui/utils`, `@org/ui/styles.css` and `@org/ui-rhf`.
  - No tsconfig `paths` pointing at library source. An app-internal `@/*` alias is fine.
  - Never import radix-ui, sonner, cmdk, @tanstack/react-table, recharts, react-day-picker or date-fns.
  - Missing pieces go in `apps/budget/components/`.
  - Read `/Users/o.borovets/Desktop/N/claude_info/packages/ui/AGENTS.md`, and the `### <Component>` sections of `packages/ui/README.md` / `packages/ui-rhf/README.md` as needed.
- ESLint (`/Users/o.borovets/Desktop/N/claude_info/eslint.config.js`):
  - `strictTypeChecked`, `consistent-type-definitions: type`, function-declaration components, `import-x/order` (alphabetised, blank lines between groups), `no-nested-ternary`, `no-console` (only warn and error allowed), jsx-a11y strict.
  - `import-x/no-default-export` is only off for `apps/*/app/**/{page,layout,not-found,error,global-error,loading,template,default}.tsx` and `**/*.config.{ts,js,mjs}`.
- `@org/ui` already depends on `lucide-react ^1.73.0`. The app adds the same range to use icons directly.
- RHF pattern: `useForm<z.input<S>, unknown, z.output<S>>({ resolver: zodResolver(schema) })`, `<form noValidate onSubmit={(e) => void handleSubmit(onSubmit)(e)}>`, pass `control`, and set `required` yourself.
- Alerts inserted after load go inside an always-mounted `role="status"` wrapper. ConfirmDialog opened from a DropdownMenu is rendered outside the menu content and controlled via `open`/`onOpenChange` (README "Opening a dialog from a menu item").
- Root `.gitignore` has no `.env*` entry today. Root `.prettierignore` exists. Turbo 2.11 runs `build`/`typecheck`/`lint` with `dependsOn: ["^build"]`.

## Dependencies (`apps/budget/package.json`, name `budget`, private, `"type": "module"`, engines node `>=24.11.0`)
Versions checked on npm on 2026-11-16.

dependencies:
```
"@hookform/resolvers": "^7.0.6",   // same as ui-rhf dev; zod 4 support
"@org/ui": "workspace:*", "@org/ui-rhf": "workspace:*",
"better-auth": "^1.7.25",           // peer next ^16, drizzle-orm ^0.45.2
"drizzle-orm": "^0.45.4",
"lucide-react": "^1.73.0",          // same as @org/ui → deduped
"next": "16.4.6",                   // matches portfolio + root @next/eslint-plugin-next
"next-intl": "^4.15.1",             // peer next ^16
"postgres": "^3.4.9",               // NOT 4.x (D1)
"react": "catalog:", "react-dom": "catalog:",
"react-hook-form": "^7.92.0",
"server-only": "^0.0.1",
"zod": "^4.6.7"
```
devDependencies:
```
"@electric-sql/pglite-socket": "^0.2.19",  // brings @electric-sql/pglite 0.5.16 + `pglite-server` bin
"@tailwindcss/postcss": "catalog:", "tailwindcss": "catalog:",
"@types/node": "^24.19.2", "@types/react": "catalog:", "@types/react-dom": "catalog:",
"drizzle-kit": "^0.31.11",
"tsx": "^4.23.15",
"typescript": "catalog:"
```
Do not add next-themes, dotenv, pg, @neondatabase/serverless or recharts. If pnpm reports ignored build scripts, add only those packages to `allowBuilds` in `pnpm-workspace.yaml`.

scripts:
```
"dev": "pglite-server --db=.pglite --port=54320 --max-connections=10 --run \"next dev --port 3001\"",
"dev:next": "next dev --port 3001",              // when DATABASE_URL points elsewhere
"db:server": "pglite-server --db=.pglite --port=54320 --max-connections=10",
"db:generate": "drizzle-kit generate",
"db:migrate": "drizzle-kit migrate",             // needs dev or db:server running
"db:seed": "tsx --env-file-if-exists=.env.local scripts/seed.ts",
"db:studio": "drizzle-kit studio",
"build": "next build", "start": "next start --port 3001",
"typecheck": "next typegen && tsc --noEmit",
"lint": "eslint . --max-warnings 0"
```

## File structure (apps/budget)
```
package.json  tsconfig.json  next.config.ts  postcss.config.mjs  drizzle.config.ts  turbo.json
.env.example  README.md  global.d.ts  proxy.ts
app/
  globals.css  layout.tsx  page.tsx (redirect('/dashboard'))  not-found.tsx
  icon.svg  apple-icon.tsx  manifest.ts
  pwa-icon/[variant]/route.tsx
  api/auth/[...all]/route.ts
  (auth)/layout.tsx  (auth)/sign-in/page.tsx  (auth)/sign-up/page.tsx
  (app)/layout.tsx  (app)/error.tsx
  (app)/dashboard/page.tsx  (app)/dashboard/loading.tsx
  (app)/transactions/page.tsx  (app)/transactions/loading.tsx
  (app)/settings/page.tsx  (app)/settings/members/page.tsx
  (app)/settings/categories/page.tsx  (app)/settings/limits/page.tsx
components/
  shell/{app-shell,bottom-nav,sidebar-nav,page-header}.tsx  shell/nav-items.ts
  auth/{sign-in-form,sign-up-form}.tsx
  preferences/{locale-switcher,theme-switcher,theme-sync,sign-out-button}.tsx
  members/{member-list,member-form-dialog,member-avatar}.tsx
  categories/{category-list,category-form-dialog,category-icon,icon-picker}.tsx
  shared/{color-picker,period-select,money-text}.tsx
  limits/{limit-list,limit-form-dialog,limit-progress,limit-alerts}.tsx
  transactions/{transaction-sheet-provider,transaction-form,transaction-list,
                transaction-row-actions,transaction-filters,pagination}.tsx
  dashboard/{kpi-cards,expenses-by-category-chart,income-expense-chart,
             expenses-by-member-chart,balance-chart,recent-transactions}.tsx
hooks/use-media-query.ts
i18n/config.ts  i18n/request.ts
messages/en.ts  messages/uk.ts
lib/            (isomorphic: no server-only, no next/*)
  format.ts  dates.ts  period.ts  limits.ts  colors.ts  category-icon-keys.ts
  default-categories.ts  action-result.ts  display.ts
  schemas/{auth,member,category,limit,transaction,filters,preferences}.ts
server/
  env.ts  auth.ts  session.ts
  db/index.ts  db/schema.ts  db/bootstrap.ts  db/migrations/ (generated)
  queries/{members,categories,limits,transactions,dashboard}.ts   ('server-only')
  actions/{auth,preferences,members,categories,limits,transactions}.ts ('use server')
scripts/seed.ts
```
- `server/env.ts`, `server/db/*` and `lib/*` must **not** import `server-only` or `next/*`, because the seed imports them.
- Queries, actions, `server/auth.ts` and `server/session.ts` start with `import 'server-only'`.
- `'use server'` files export only async functions. Schemas and types live in `lib/schemas`.

## Config changes
1. `apps/budget/tsconfig.json`: same as portfolio, plus `"paths": { "@/*": ["./*"] }` and `"exclude": ["node_modules", ".pglite"]`.
2. `apps/budget/next.config.ts`: `import createNextIntlPlugin from 'next-intl/plugin'; const withNextIntl = createNextIntlPlugin('./i18n/request.ts'); export default withNextIntl(nextConfig);`.
3. `apps/budget/drizzle.config.ts`:
   - `defineConfig({ dialect:'postgresql', schema:'./server/db/schema.ts', out:'./server/db/migrations', casing:'snake_case', strict:true, dbCredentials:{ url } })`.
   - Load env first: `if (existsSync('.env.local')) process.loadEnvFile('.env.local')`. Read `url` from `process.env.DATABASE_URL` and throw a clear error if it is missing; no `!`.
4. `apps/budget/turbo.json`: `{ "extends": ["//"], "tasks": { "build": { "env": ["DATABASE_URL","BETTER_AUTH_SECRET","BETTER_AUTH_URL","APP_TIME_ZONE"], "inputs": ["$TURBO_DEFAULT$", ".env*"] } } }`. Root `turbo.json` is unchanged.
5. `apps/budget/.env.example`:
   ```
   DATABASE_URL=postgres://postgres:postgres@127.0.0.1:54320/postgres
   DATABASE_POOL_MAX=1           # keep 1 with pglite-server; 10 for real Postgres/Neon/Supabase
   BETTER_AUTH_SECRET=change-me  # openssl rand -base64 32
   BETTER_AUTH_URL=http://localhost:3001
   APP_TIME_ZONE=Europe/Kyiv
   ```
   `server/env.ts` exports `getEnv()`, a memoised zod parse with a default for `APP_TIME_ZONE` and `DATABASE_POOL_MAX` coerced (default 1).
6. Root `/Users/o.borovets/Desktop/N/claude_info/.gitignore`: add `.env*`, `!.env.example`, `.pglite`.
7. Root `.prettierignore`: add `apps/budget/server/db/migrations` and `.pglite`.
8. Root `eslint.config.js`: extend the no-default-export override `files` with `'apps/*/app/**/{manifest,icon,apple-icon,opengraph-image,robots,sitemap}.{ts,tsx}'` and `'apps/*/i18n/request.ts'`. `proxy.ts` uses a named `proxy` export and route handlers use named `GET`/`POST`, so neither needs the override.
9. `global.d.ts`: `declare module 'next-intl' { interface AppConfig { Locale: Locale; Messages: typeof en } }`. Add `// eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- module augmentation requires an interface`.
10. `/Users/o.borovets/Desktop/N/claude_info/.claude/launch.json`: add a `budget` entry (`pnpm turbo run dev --filter=budget...`, port 3001). Do this in step 5.

## DB schema (`server/db/schema.ts`, drizzle `pg-core`, `casing: 'snake_case'` in both `drizzle()` and config)

**Better Auth core tables** use text ids generated by Better Auth. Write them by hand, or generate with `pnpm dlx auth@1.7.25 generate` and paste the output:
- `user`: id text pk, name text not null, email text not null unique, emailVerified boolean not null default false, image text, createdAt, updatedAt timestamptz not null default now.
- `session`: id text pk, expiresAt timestamptz not null, token text not null unique, createdAt, updatedAt, ipAddress text, userAgent text, userId text not null → user.id **on delete cascade**; index(userId).
- `account`: id text pk, accountId text not null, providerId text not null, userId → user.id cascade, accessToken, refreshToken, idToken text, accessTokenExpiresAt, refreshTokenExpiresAt timestamptz, scope text, password text, createdAt, updatedAt; index(userId).
- `verification`: id text pk, identifier text not null, value text not null, expiresAt timestamptz not null, createdAt, updatedAt; index(identifier).

**Domain tables.** Every one has `id uuid pk defaultRandom()` and `createdAt timestamptz not null default now()`. Enum `pgEnum('txn_type', ['income','expense'])`. Colour is a `text` holding one of `chart-1`…`chart-5`, validated in zod.

| table | columns | constraints / indexes |
|---|---|---|
| `families` | userId text not null → user.id **cascade**, name text null | unique(userId), so one family per account |
| `members` | familyId uuid → families.id **cascade**, name text not null, color text not null, sortOrder int not null default 0, archivedAt timestamptz null | index(familyId) |
| `categories` | familyId → families **cascade**, type txn_type not null, key text null (default template key), name text null (custom name or rename override), icon text null, color text not null, sortOrder int default 0, archivedAt timestamptz null | check `key is not null or name is not null`; unique index (familyId, key) `where key is not null`; index(familyId, type) |
| `transactions` | familyId → families **cascade**, type txn_type not null, amount integer not null, occurredOn date(mode 'string') not null, categoryId uuid → categories **restrict**, memberId uuid → members **restrict**, note text null, updatedAt timestamptz not null default now | check `amount > 0`; index(familyId, occurredOn desc, createdAt desc); index(familyId, categoryId); index(familyId, memberId) |
| `budget_limits` | familyId → families **cascade**, categoryId uuid null → categories **cascade** (null = total), amount integer not null, updatedAt | check `amount > 0`; unique(familyId, categoryId) **`.nullsNotDistinct()`** (PG15+, fine on PGlite 17) |

Deleting the user cascades to the family and then to everything else. Members and categories that are used by transactions are archived, never hard-deleted (FK restrict).

**`server/db/index.ts`**: `getDb()` is memoised on `globalThis` so it survives dev HMR. It runs `postgres(getEnv().DATABASE_URL, { max: getEnv().DATABASE_POOL_MAX, prepare: false })` and `drizzle({ client, schema, casing: 'snake_case' })`. Export `type Db`.

**`server/db/bootstrap.ts`**: `bootstrapFamily(db, { userId, memberName }): Promise<string /* familyId */>`.
- Runs inside `db.transaction`.
- Inserts the family with `onConflictDoNothing({ target: families.userId })`. If a family already exists, return its id.
- Otherwise insert the first member (`memberName`, `chart-1`) and all `DEFAULT_CATEGORIES` (key, type, icon, color, sortOrder = index). The step 1 commit doesn't touch transactions.

**Default categories** (`lib/default-categories.ts`): `{ key, type, icon, color }[]`. Colours cycle through chart-1..5. Display names live only in messages under `categories.defaults.<key>`.

| key | type | icon (lucide key) | uk | en |
|---|---|---|---|---|
| groceries | expense | shopping-cart | Продукти | Groceries |
| dining | expense | utensils | Кафе та ресторани | Cafes & restaurants |
| transport | expense | bus | Транспорт | Transport |
| car | expense | car | Авто | Car |
| housing | expense | house | Житло та комуналка | Housing & utilities |
| communication | expense | wifi | Зв'язок та інтернет | Phone & internet |
| health | expense | heart-pulse | Здоров'я | Health |
| clothing | expense | shirt | Одяг та взуття | Clothing & shoes |
| kids | expense | baby | Діти | Kids |
| education | expense | graduation-cap | Освіта | Education |
| entertainment | expense | film | Розваги | Entertainment |
| gifts | expense | gift | Подарунки | Gifts |
| household | expense | sofa | Дім і господарство | Household |
| pets | expense | paw-print | Тварини | Pets |
| other_expense | expense | circle-ellipsis | Інше | Other |
| salary | income | briefcase | Зарплата | Salary |
| side_income | income | laptop | Підробіток | Side income |
| gifts_received | income | gift | Подарунки | Gifts received |
| refunds | income | undo-2 | Повернення коштів | Refunds |
| savings | income | piggy-bank | Із заощаджень | From savings |
| other_income | income | circle-ellipsis | Інше | Other |

- `lib/category-icon-keys.ts`: an `as const` tuple. It holds the keys above plus `fuel, plane, smartphone, dumbbell, book, wallet, tag, coffee, pill, train`.
- `components/categories/category-icon.tsx` maps each key to the lucide component; unknown or null falls back to `Tag`.
- Icon names are translated under `icons.<key>` because the picker needs accessible names.
- `lib/display.ts`: `categoryLabel(cat, t) = cat.name ?? t(`categories.defaults.${cat.key}`)`.

**Seed (`scripts/seed.ts`, deterministic PRNG with a fixed seed):**
1. Delete the user `demo@budget.local` if present (cascade).
2. Insert the user (name "Олена") and account (`providerId 'credential'`, `accountId = userId`, `password = await hashPassword('demo12345')` from `better-auth/crypto`), then `bootstrapFamily`.
3. Add members "Андрій" (chart-2) and "Софія" (chart-3).
4. Step 2: add limits: total 40,000 UAH; groceries 12,000; dining 3,000 (set so it ends up >100% this month); transport 2,000 (set so it ends up ~85%).
5. Step 3: add ~150 transactions over the current and previous 5 months: salaries on the 5th and 20th for two members, realistic expenses across 8–10 categories, notes on about 20% of rows, and a few rows today.
6. Print the credentials.

## Auth (`server/auth.ts`, `server/session.ts`, `proxy.ts`)
- `createAuth()` returns `betterAuth({ secret, baseURL: BETTER_AUTH_URL, database: drizzleAdapter(getDb(), { provider: 'pg', schema: { user, session, account, verification } }), emailAndPassword: { enabled: true, minPasswordLength: 8, maxPasswordLength: 128, autoSignIn: true, requireEmailVerification: false }, session: { cookieCache: { enabled: true, maxAge: 300 } }, databaseHooks: { user: { create: { after: async (user) => { await bootstrapFamily(getDb(), { userId: user.id, memberName: user.name }); } } } }, plugins: [nextCookies()] })`.
- `getAuth()` memoises `createAuth()`. Export `type Auth = ReturnType<typeof createAuth>`.
- `app/api/auth/[...all]/route.ts`: `export async function GET(req: Request) { return toNextJsHandler(getAuth()).GET(req); }`, and the same for POST.
- `server/session.ts`:
  - `getSession = cache(async () => getAuth().api.getSession({ headers: await headers() }))`.
  - `requireFamily = cache(async (): Promise<{ userId: string; userName: string; familyId: string }> => …)`. If there is no session, `redirect('/sign-in')`. It then calls `bootstrapFamily(...)`, which also self-heals if the sign-up hook failed. One indexed query.
- `server/actions/auth.ts`:
  - `signUpAction(input)` and `signInAction(input)`: zod parse, then `getAuth().api.signUpEmail|signInEmail({ body, headers: await headers() })` inside try/catch on `APIError` (from `better-auth/api`). Return `{ ok:false, error:'auth.invalidCredentials' | 'auth.emailTaken' | 'errors.generic' }`. After the try block, `redirect(next ?? '/dashboard')`; never redirect inside the try. Validate `next` as a relative path starting with `/`.
  - `signOutAction()`: `api.signOut({ headers })`, then `redirect('/sign-in')`.
- `proxy.ts`: `export function proxy(request: NextRequest)`. If `!getSessionCookie(request)`, redirect to `/sign-in?next=<pathname>`. `export const config = { matcher: ['/((?!api/auth|_next/static|_next/image|favicon.ico|icon|apple-icon|pwa-icon|manifest.webmanifest|sign-in|sign-up).*)'] }`.
- `(auth)/layout.tsx`: if `getSession()` returns a session, redirect to `/dashboard`. Renders a centred `Card` with the app name and `LocaleSwitcher` (compact).
- Sign-up form fields: name ("Your name", which becomes the first member), email, password. The sign-in form has links to the other page. Use `FormTextField` (`type="email"`, `type="password"`, `autoComplete`). Show server errors in `<div role="alert">` + `Alert variant="destructive"`.
- **Every** query function takes `familyId` and filters by it. Every mutation by id uses `where(and(eq(t.id, id), eq(t.familyId, familyId)))`. Referenced `categoryId`/`memberId` must belong to the family; for transactions the category type must equal the transaction type, and the category or member must not be archived unless it is unchanged on edit.

## i18n
- `i18n/config.ts`:
  - `locales = ['uk','en'] as const`, `type Locale`, `defaultLocale = 'uk'`, `LOCALE_COOKIE = 'NEXT_LOCALE'`.
  - `intlLocale: Record<Locale,string> = { uk: 'uk-UA', en: 'en-US' }`.
- `i18n/request.ts`: `export default getRequestConfig(async () => …)`. Use the cookie if valid, else the first `Accept-Language` match, else `uk`. Return `{ locale, messages: locale === 'uk' ? uk : en, timeZone: APP_TIME_ZONE }`.
- Root layout: `const locale = await getLocale()` and `<html lang={locale}>`. Wrap body content in `<NextIntlClientProvider>`. Pass translated `containerAriaLabel` to `<Toaster>`.
- `setLocaleAction(locale)` (`server/actions/preferences.ts`): zod enum, then `(await cookies()).set(LOCALE_COOKIE, v, { path:'/', maxAge: 31536000, sameSite:'lax' })`, then `revalidatePath('/', 'layout')`. `LocaleSwitcher` (client) uses a `Select` (or a `RadioGroup` in settings) and calls the action inside `useTransition`, then `router.refresh()`.
- Message namespaces in `messages/en.ts` (en is the source of types; uk is `export const uk: typeof en = {...}`):
  - `common`: save, cancel, edit, delete, archive, restore, add, close, loading, appName, optional
  - `nav`: dashboard, transactions, settings, addTransaction, mainNavLabel
  - `auth`: signIn, signUp, signOut, name, email, password, noAccount, haveAccount, invalidCredentials, emailTaken, noEmailVerificationNote
  - `dashboard`: title, balance, income, expenses, topCategory, noData, charts.{byCategory, byCategoryDesc, incomeVsExpense, byMember, balanceOverTime, other}, recent, viewAll
  - `transactions`: title, income, expense, type, amount, date, category, member, note, empty, emptyHint, addTitle, editTitle, deleteTitle, deleteDescription, saved, deleted, filters.{title, all, apply, reset, active}, dayTotal, pagination.{prev, next, page}
  - `period`: label, thisMonth, lastMonth, custom, from, to
  - `members`: title, name, color, add, edit, empty, archived, archivedNotice, deleteTitle, deleteDescription
  - `categories`: title, expenseTab, incomeTab, name, icon, color, add, edit, archived, archiveTitle, `defaults.<key>` for all 21 keys
  - `icons.<key>`; `colors.chart-1..5` ("Colour 1"…)
  - `limits`: title, total, perCategory, spentOf (`{spent} of {limit}`), percent, warning, exceeded, setLimit, removeLimit, alert.{warningTitle, exceededTitle, list}, toast.{warning, exceeded} (ICU `{name}`/`{percent}`), monthLabel
  - `settings`: title, language, theme, themeLight, themeDark, themeSystem, account
  - `validation`: required, amountRequired, amountPositive, amountTooLarge, invalidDate, nameRequired, nameTooLong, noteTooLong, emailInvalid, passwordTooShort, rangeInvalid
  - `errors`: generic, notFound, categoryMismatch
  - `ui`: closeLabel, toasterLabel, loading
- Pass translated `closeLabel`, `labels` and `label` to library components (Sheet, Dialog, Spinner, Chip `deleteLabel`, Toaster).

## Theme
- Root layout reads `theme` from `cookies()`. Render `<html lang className={theme === 'dark' ? 'dark' : undefined} suppressHydrationWarning>`.
- `<head>` contains `<script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />`. The script reads `document.cookie` `theme` (default system), resolves `prefers-color-scheme`, toggles `dark` on `documentElement` and sets `style.colorScheme`, all wrapped in try/catch.
- `ThemeSync` (client, mounted in the root layout) listens to `matchMedia` changes when the cookie is `system`.
- `ThemeSwitcher` (`RadioGroup` light/dark/system in settings) writes `document.cookie = 'theme=…; path=/; max-age=31536000; samesite=lax'` and applies the class immediately. No server action is needed.
- `export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: [{ media: '(prefers-color-scheme: light)', color: '#ffffff' }, { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' }] }`.

## `app/globals.css`
Keep the portfolio imports, then add `@theme inline { --color-chart-1: var(--chart-1); … --color-chart-5: var(--chart-5); }` so `bg-chart-N`, `text-chart-N` and `ring-chart-N` exist. A duplicate declaration is harmless if the library already has it. `lib/colors.ts` holds `CHART_COLORS = ['chart-1',…,'chart-5'] as const` and literal class maps (`dotClass`, `ringClass`, `textClass`) so Tailwind sees full class names. Charts use `var(--chart-N)`.

## Isomorphic lib
- `format.ts`:
  - `formatMoney(minor, locale)` and `formatMoneyCompact(minor, locale)` (`notation:'compact'`, for axes).
  - `formatDate(iso, locale, 'long'|'short')`, `formatMonth('YYYY-MM', locale)`, `formatPercent`. All dates use `timeZone:'UTC'`.
  - `getInitials(name)`.
- `dates.ts`: `todayIso(timeZone?)` (via `Intl.DateTimeFormat('en-CA', { timeZone })`), `monthOf(iso)`, `monthRange('YYYY-MM') → {from,to}`, `addMonths('YYYY-MM', n)`, `daysBetween`. Pure string and `Date.UTC` maths.
- `period.ts`:
  - `type Period = { kind:'month'; month:string; from:string; to:string } | { kind:'range'; from:string; to:string }`.
  - `parsePeriod(searchParams, today)`: `?month=YYYY-MM` or `?from=&to=`. An invalid range, `from > to` or more than 366 days falls back to the current month.
  - `periodToSearchParams`.
- `limits.ts`:
  - `type LimitLevel = 'ok'|'warning'|'exceeded'`.
  - `getLimitLevel(spent, limit)`: exceeded if `spent >= limit`; warning if `spent * 5 >= limit * 4`; else ok. Integer maths.
  - `levelRank`.
- `action-result.ts`: `type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; error: string /* message key */; fieldErrors?: Partial<Record<string, string>> }`.
- `schemas/*`. `msg` defaults to identity; error messages are `validation.*` keys.
  - `money(msg)`: `z.number().nullable().transform((v, ctx) => { if (v === null) { ctx.addIssue({ code:'custom', message: msg('validation.amountRequired') }); return z.NEVER; } return v; }).pipe(z.number().int().min(1, …).max(100_000_000, …))`. This fits `FormAmountField` (`number | null`).
  - `transactionSchema(msg)`: `{ type: z.enum(['income','expense']), amount: money, occurredOn: z.iso.date(msg(...)), categoryId: z.uuid(), memberId: z.uuid(), note: z.string().trim().max(200).transform(v => v || null) }`. `updateTransactionSchema = transactionSchema().extend({ id: z.uuid() })`.
  - `memberSchema`: `{ name: trim 1..40, color: z.enum(CHART_COLORS) }`.
  - `categorySchema`: `{ type, name: trim 1..40, icon: z.enum(ICON_KEYS).nullable(), color }`. Update omits `type`. Editing a default category's name sets `name` (an override).
  - `limitSchema`: `{ categoryId: z.uuid().nullable(), amount: money }`.
  - `signUpSchema`: name 1..60, `z.email()`, password 8..128. `signInSchema`: email, password min 1, `next` optional.
  - `transactionFiltersSchema`: search params `type`, `category`, `member`, `month`, `from`, `to`, `page`, each `.optional().catch(undefined)`; `page` is coerced int ≥ 1.
  - `localeSchema`.
- Client forms: `const schema = useMemo(() => transactionSchema((k) => t(k)), [t])` with `t = useTranslations()`.

## Server actions (all `'use server'`)
Each action starts with `const { familyId } = await requireFamily()`, then `schema().safeParse(input)`. On failure it returns `{ ok:false, error:'errors.generic', fieldErrors }`. It then checks ownership and runs the mutation, calls `revalidatePath('/', 'layout')` and returns an `ActionResult`.

- `auth.ts`: `signUpAction`, `signInAction`, `signOutAction`.
- `preferences.ts`: `setLocaleAction`.
- `members.ts`:
  - `createMemberAction` (sortOrder = max + 1), `updateMemberAction`, `restoreMemberAction(id)`.
  - `deleteMemberAction(id) → ActionResult<{ archived: boolean }>`: hard delete if the member has no transactions, otherwise set `archivedAt`.
  - Forbid archiving or deleting the last active member: return `members.lastMemberError` (add this key).
- `categories.ts`: `createCategoryAction`, `updateCategoryAction`, `setCategoryArchivedAction({ id, archived })`.
- `limits.ts`: `upsertLimitAction` (`onConflictDoUpdate` on (familyId, categoryId); the category must be an expense category of the family), `deleteLimitAction({ categoryId | null })`.
- `transactions.ts`:
  - `createTransactionAction`, `updateTransactionAction`: `ActionResult<{ crossings: LimitCrossing[] }>`.
  - `deleteTransactionAction(id)`.
  - `type LimitCrossing = { scope: 'total'|'category'; categoryId: string | null; level: 'warning'|'exceeded'; percent: number }`. Compute it only for expenses: call `getLimitStatuses(familyId, monthRange(monthOf(occurredOn)))` before and after the write. Report entries whose level rank increased and whose `categoryId` is null or equals the saved category.
  - The client shows `toast(t('limits.toast.exceeded' | 'limits.toast.warning', { name, percent }))` per crossing. The dashboard Alert holds the same info, so the toast is never the only place it appears.

## Queries (`server/queries/*`, `'server-only'`, all take `familyId`)
- `members.ts`: `listMembers(familyId, { includeArchived })`.
- `categories.ts`: `listCategories(familyId, { type?, includeArchived })`.
- `getFormOptions(familyId)`: active members and categories, used by the `(app)` layout for the transaction sheet. Every transaction row carries its own category and member, so archived ones still display.
- `transactions.ts`:
  - `listTransactions(familyId, filters, { page, pageSize: 50 })`: join category (key, name, icon, color, type) and member (name, color). Order by `occurredOn desc, createdAt desc`. Return `{ rows, total, income, expense }` for the filtered set (one count/sum query using `filter (where …)`).
  - `getTransaction(familyId, id)`.
- `limits.ts`: `getLimitStatuses(familyId, { from, to })` returns `{ categoryId, limit, spent, level, percent }[]`. SQL:
  ```sql
  select l.category_id, l.amount as limit, coalesce(sum(t.amount),0)::bigint as spent
  from budget_limits l
  left join transactions t on t.family_id = l.family_id and t.type = 'expense'
    and t.occurred_on between $from and $to
    and (l.category_id is null or t.category_id = l.category_id)
  where l.family_id = $familyId
  group by l.id
  ```
- `dashboard.ts`, using drizzle `sql` / `db.execute<Row>()`, with every bigint converted via `Number()`:
  1. `getBalance(familyId)`: `coalesce(sum(case when type='income' then amount else -amount end),0)::bigint` over all time.
  2. `getPeriodTotals(familyId, from, to)`: `sum(amount) filter (where type='income')` and the same for expense.
  3. `getExpensesByCategory(familyId, from, to)`: group by category id, ordered by sum desc. In TS, keep the top 5 and merge the rest into an "Other" slice. The first row is the top-category KPI.
  4. `getMonthlyIncomeExpense(familyId, endMonth)`, last 6 months including zero months:
     ```sql
     with months as (select generate_series(date_trunc('month',$end::date) - interval '5 months',
                     date_trunc('month',$end::date), interval '1 month')::date as m)
     select to_char(m,'YYYY-MM') as month,
       coalesce(sum(t.amount) filter (where t.type='income'),0)::bigint as income,
       coalesce(sum(t.amount) filter (where t.type='expense'),0)::bigint as expense
     from months left join transactions t on t.family_id=$f
       and t.occurred_on >= m and t.occurred_on < (m + interval '1 month')
     group by m order by m
     ```
  5. `getExpensesByMember(familyId, from, to)`: group by member, include name and colour.
  6. `getBalanceSeries(familyId, from, to)`:
     ```sql
     with days as (select d::date as day from generate_series($from::date,$to::date,interval '1 day') d),
     net as (select occurred_on as day, sum(case when type='income' then amount else -amount end) as net
             from transactions where family_id=$f and occurred_on between $from and $to group by occurred_on),
     opening as (select coalesce(sum(case when type='income' then amount else -amount end),0) as v
                 from transactions where family_id=$f and occurred_on < $from)
     select to_char(days.day,'YYYY-MM-DD') as day,
       ((select v from opening) + sum(coalesce(net.net,0)) over (order by days.day))::bigint as balance
     from days left join net on net.day = days.day order by days.day
     ```
  7. `getRecentTransactions(familyId, 5)`: reuse the `listTransactions` row shape.

## Pages and components
- **`(app)/layout.tsx`** (server): `requireFamily()` and `getFormOptions()`, then `<TransactionSheetProvider options locale>` wrapping `<AppShell>`.
  - `AppShell` (client): `<a href="#main">` skip link, `SidebarNav` (`hidden md:flex`, fixed left, w-60) and `<main id="main" className="pb-24 md:pb-8 md:pl-60">`.
  - `BottomNav` (`md:hidden`, fixed bottom, `pb-[env(safe-area-inset-bottom)]`, `bg-background border-t`): Links with lucide icons and visible labels, `aria-current="page"` via `usePathname`. The centre "Add" control is a `Button size="icon-lg"` with `aria-label={t('nav.addTransaction')}`. Nav items: `/dashboard` LayoutDashboard, `/transactions` ReceiptText, `/settings` Settings. Both navs are `<nav aria-label>`.
  - `PageHeader`: an `h1` plus an optional action slot.
- **`TransactionSheetProvider`** (client context): `openCreate(type?)`, `openEdit(tx)`. It renders one `Sheet` (`side` = `useMediaQuery('(min-width: 768px)') ? 'right' : 'bottom'`, content `max-h-[90dvh]` on bottom, `closeLabel` translated) with `SheetTitle`, then `TransactionForm`.
- **`TransactionForm`**:
  - `FormRadioGroup` type (horizontal; on change, reset `categoryId`).
  - `FormAmountField` (`currency="UAH"`, `locale={intlLocale[locale]}`, `inputMode` handled by the component, autofocus on create).
  - `FormDatePicker` (`locale={locale === 'uk' ? dateLocaleUk : dateLocaleEnUS}`, `max` = today + 1 year).
  - `FormSelect` category, filtered by type, with labels from `categoryLabel`.
  - `FormSelect` member, defaulting to the last-used member (localStorage `budget:lastMember`) or the first.
  - `FormTextarea` note (`maxLength 200`, `showCount`).
  - `SheetFooter` holds a Save `Button loading` and `SheetClose` Cancel. On success: toast "saved", crossing toasts, close.
  - If there are no members or no categories of that type, show `EmptyState` with a link to settings.
- **Dashboard** (`dashboard/page.tsx`, server):
  - Await `searchParams` and `parsePeriod`. Run the queries in `Promise.all`. `PageHeader` with `PeriodSelect`.
  - `PeriodSelect` (client): `Select` with this month, last month, 10 earlier months and custom. Custom shows two `DatePicker`s and an Apply button. It updates the URL via `router.replace`, so it is reused on transactions.
  - Then `LimitAlerts` (static `Alert`; destructive for exceeded with title "Limit exceeded: …", default for warnings; no role because it is static at load), then `KpiCards`.
  - `KpiCards`: 4 `Card`s, `grid-cols-2 lg:grid-cols-4`. Balance (all-time), Income, Expenses, Top category (name and amount). `CardTitle asChild` → `h2`.
  - Chart grid (`lg:grid-cols-2`), each chart in a `Card` with an `h2`:
    - `ExpensesByCategoryChart`: `PieChart`/`Pie` donut (`innerRadius`). Text alternative is a **visible** list of category, amount and % below it.
    - `IncomeExpenseChart`: `BarChart`, 2 `Bar`s, `XAxis` with `formatMonth` short, `YAxis` with `formatMoneyCompact`.
    - `ExpensesByMemberChart`: `BarChart layout="vertical"`.
    - `BalanceChart`: `AreaChart`.
    - The last three each include an sr-only `Table` with a `TableCaption`.
    - All charts use `ChartContainer` (`config`, `label`, `description`), `ChartTooltip` + `ChartTooltipContent valueFormatter={(v) => formatMoney(v, locale)}` and `ChartLegend` where there is more than one series.
    - Config keys are `c0..cN` / `income` / `expense` / `balance`, with colours `var(--chart-N)`.
    - Chart components are `'use client'` app files and receive only serialisable data.
  - Then a limits `Card` with `LimitProgress` rows, linking to `/settings/limits`.
  - `LimitProgress`: label, "spent of limit (p%)", an `aria-hidden` bar div (`bg-primary` / `bg-chart-4` / `bg-destructive`) and a `Badge` "Warning"/"Exceeded", so colour is not the only signal.
  - Then `RecentTransactions` (reuses the list row) with a "View all" link.
  - With no data: `EmptyState` titled `h2` with an add button.
  - `loading.tsx`: `Skeleton`s inside an `aria-busy` container plus sr-only text.
- **Transactions** (`transactions/page.tsx`):
  - `PageHeader` with an Add button on md+. Below it a summary line (income, expense and count for the filters), then `TransactionFilters`.
  - `TransactionFilters` (client): a "Filters" `Button` with the active count opens a `Sheet` (bottom/right) with `Select` type, category, member and `PeriodSelect`, plus Apply and Reset. Active filters show as `Chip`s with `onDelete` and a translated `deleteLabel`. State lives in the URL.
  - `TransactionList`: for each day, `<section>` with `<h2>` (formatted date plus the day's net), then `<ul>`. Each row shows a `CategoryIcon` in a tinted circle, the category label, the member (`MemberAvatar` size `sm` with a colour ring) and note in `text-muted-foreground`, and the amount (`+`/`−` prefix plus an sr-only "income/expense"). The row is a button that calls `openEdit`.
  - `TransactionRowActions`: `DropdownMenu` (Edit, Delete destructive) with an `aria-label` that includes the category and amount. `ConfirmDialog` sits outside the menu and is controlled.
  - `Pagination`: Prev/Next links that keep the filters.
  - Empty: `EmptyState`.
- **Settings** (`settings/page.tsx`):
  - Cards: Language (`LocaleSwitcher`, `RadioGroup` uk/en), Theme (`ThemeSwitcher`), links to Members, Categories and Limits (a list of `Link`s with chevrons), Account (email and `SignOutButton`, a form calling `signOutAction`).
  - Subpages show a `Breadcrumb` back to Settings.
  - `members`: `MemberList` (avatar, name, archived `Badge`, `DropdownMenu` with edit, delete or restore). `MemberFormDialog` is a `Dialog` with `FormTextField` name and `ColorPicker`.
  - `categories`: `Tabs` expense/income (`TabsList aria-label`). `CategoryList` rows have icon, label and archived badge, with a menu for edit and archive/restore. `CategoryFormDialog` has name, `IconPicker` and `ColorPicker`.
  - `ColorPicker` and `IconPicker`: `<fieldset>` + `<legend>` with visually-hidden native radios, labels showing a swatch or icon and an sr-only name, bound with `useController`.
  - `limits`: a total-limit row plus one row per active expense category, showing the current limit or "—", with Set/Remove. `LimitFormDialog` has a `FormAmountField`.

## PWA
- `app/manifest.ts` (`MetadataRoute.Manifest`, default export):
  - `name: 'Family Budget'`, `short_name: 'Budget'`, `start_url: '/dashboard'`, `display: 'standalone'`, `background_color: '#ffffff'`, `theme_color: '#ffffff'`.
  - `icons`: `/pwa-icon/192` (192, png), `/pwa-icon/512` (512, png) and `/pwa-icon/maskable-512` (`purpose: 'maskable'`).
- `app/pwa-icon/[variant]/route.tsx`:
  - `generateStaticParams` returns `192`, `512` and `maskable-512`. Set `dynamicParams = false` and `dynamic = 'force-static'`.
  - `GET(_req, ctx: RouteContext<'/pwa-icon/[variant]'>)` returns `new ImageResponse(<BrandMark padded={maskable} />, { width, height })` from `next/og`.
  - `BrandMark` (in `components/brand-mark.tsx`) is plain JSX plus inline `<svg>`: a rounded square, a solid brand colour, a white coin circle and two horizontal bars (a stylised ₴). No text glyphs, because fonts may lack ₴. Maskable keeps the mark inside the central 60%.
- `app/apple-icon.tsx`: `ImageResponse` 180×180, default export (covered by the eslint change). `app/icon.svg` is a static file with the same drawing.
- Metadata: `appleWebApp: { capable: true, title: 'Budget', statusBarStyle: 'default' }`. No service worker and no offline support.

## Constraints
- `'use client'` only on interactive components, the providers, the chart files and the forms. Pages and layouts stay Server Components and pass only serialisable props, never functions, to `@org/ui` and client components.
- Use theme token classes only, plus the `chart-N` utilities. Never put `text-muted-foreground` on `bg-muted`. Merge classes with `cn` from `@org/ui/utils`.
- Do not change `packages/*`, `apps/portfolio` or the root `turbo.json`. Root edits are limited to `.gitignore`, `.prettierignore`, `eslint.config.js` and `.claude/launch.json`.
- No test files and no deploy config.
- Apps need no changeset; use `pnpm changeset --empty` only if CI asks.
- Minimum touch target 44px for nav, row and menu triggers on mobile.

## Ordered steps (one commit each; branch `feat/budget-app`)
Shared checks for every step:
- `pnpm --filter budget typecheck` passes.
- `pnpm --filter budget lint` passes.
- `pnpm lint:root` passes.
- `pnpm format:check` passes.
- `pnpm --filter budget build` succeeds **without `.env.local`**.

**1. Scaffold, DB, auth, i18n and theme infra** (`feat(budget): scaffold app with db, auth, i18n`)
- Work: all config files; the full schema plus the first migration from `db:generate`; `env`/`db`/`bootstrap`; auth, session, proxy and the auth pages; `i18n` and messages (en+uk for the keys used so far); root layout with theme script and `ThemeSync`; `(app)` layout with `AppShell` and both navs; placeholder dashboard, transactions and settings pages with headers; seed with the demo user and members.
- Manual checks:
  - `cp .env.example .env.local`, then `pnpm --filter budget dev`. In another terminal run `db:migrate` then `db:seed`.
  - `/dashboard` redirects to `/sign-in`.
  - Sign-up creates the account and lands on the dashboard. The DB has a family, 1 member and 21 categories.
  - Sign-in works for the demo account.
  - The bottom nav shows at 375px and the sidebar at ≥768px.
  - A dark cookie gives no flash.

**2. Settings: members, categories, limits, language, theme, sign out** (`feat(budget): settings for members, categories and limits`)
- Manual checks:
  - Add, edit, delete and archive members; deleting the last one is blocked.
  - Add a custom category; rename and archive a default; unarchive works.
  - Set and remove the total and per-category limits.
  - Switching language changes all UI text and persists across reload.
  - The theme switch works, and System follows the OS.
  - Sign out works.
  - Seed now includes limits.

**3. Transactions** (`feat(budget): transactions list and add/edit sheet`)
- Manual checks:
  - At 375px, Add opens a bottom sheet; on desktop a right sheet.
  - An expense and an income save, and the toast shows.
  - The list is grouped by day with day totals.
  - Edit works, and delete goes through `ConfirmDialog`.
  - Filters for type, category, member and period update the URL and the list, chips remove filters, and pagination works.
  - The category list follows the selected type.
  - Seed adds about 150 transactions.

**4. Dashboard, charts and limits** (`feat(budget): dashboard with KPIs, charts and limit warnings`)
- Manual checks:
  - KPIs match a manual sum of the seed data.
  - All 4 charts render in light and dark, with tooltips formatted as UAH in the current locale.
  - Each chart has a visible list or an sr-only table.
  - The period switch (this month, previous month, custom) updates everything.
  - Seeded "dining" shows exceeded and "transport" shows a warning, in both the Alert and the progress rows.
  - Adding an expense that crosses 80% or 100% shows the warning toast.
  - The empty state shows for an empty month.

**5. PWA and polish** (`feat(budget): pwa manifest, icons and polish`)
- Work: manifest and icons; apple-icon; metadata and viewport; an a11y pass (headings, `aria-current`, labels, translated library strings); `apps/budget/README.md` (setup, scripts, demo credentials, switching to Neon/Supabase by changing `DATABASE_URL` and `DATABASE_POOL_MAX`, the no-email-verification note); the `launch.json` entry.
- Manual checks:
  - Chrome DevTools > Application shows a valid manifest with icons, and the app is installable.
  - The apple-touch-icon is present.
  - There is no horizontal scroll at 375px on any page.
  - Every page is fully translated in uk and en.
  - Lighthouse PWA/installability shows no errors.

## Acceptance criteria (final)
- [ ] `apps/budget` exists with the structure above; it imports only public `@org/ui` / `@org/ui-rhf` entries and never imports recharts, date-fns or react-day-picker.
- [ ] typecheck, lint, `lint:root`, `format:check` and build pass (the build without `.env.local`).
- [ ] Local run uses only `pnpm --filter budget dev`, `db:migrate` and `db:seed`, with no Docker and no cloud account. Switching DB means changing `DATABASE_URL` (plus `DATABASE_POOL_MAX`).
- [ ] Sign up and sign in work. Unauthenticated `(app)` routes redirect. Every query and action is scoped by `familyId` from `requireFamily()`.
- [ ] Members, categories (defaults translated by key) and limits CRUD work. Transactions can be created, edited and deleted, with filters.
- [ ] Dashboard: period filter, 4 KPIs, 4 charts each with a text alternative, recent list, limit warnings at ≥80% and ≥100% (Alert, progress and toast on crossing). Sums are integer kopiykas in SQL.
- [ ] uk/en switch persists via cookie. Dark/light/system works with no flash. Layout works at 375px. The PWA is installable.

Relevant paths:
- `/Users/o.borovets/Desktop/N/claude_info/apps/portfolio/` (template)
- `/Users/o.borovets/Desktop/N/claude_info/eslint.config.js`
- `/Users/o.borovets/Desktop/N/claude_info/turbo.json`
- `/Users/o.borovets/Desktop/N/claude_info/.gitignore`
- `/Users/o.borovets/Desktop/N/claude_info/.prettierignore`
- `/Users/o.borovets/Desktop/N/claude_info/.claude/launch.json`
- `/Users/o.borovets/Desktop/N/claude_info/packages/ui/AGENTS.md`
- `/Users/o.borovets/Desktop/N/claude_info/packages/ui/README.md` (Sheet, ConfirmDialog, Alert and Toast sections)
- `/Users/o.borovets/Desktop/N/claude_info/packages/ui-rhf/README.md`
- `/Users/o.borovets/Desktop/N/claude_info/SPEC.md` §14

Sources:
- [Better Auth Next.js integration](https://www.better-auth.com/docs/integrations/next)
- [next-intl without i18n routing](https://next-intl.dev/docs/getting-started/app-router/without-i18n-routing)
- npm registry (registry.npmjs.org), checked 2026-11-16: next 16.4.6, better-auth 1.7.25, drizzle-orm 0.45.4, drizzle-kit 0.31.11, postgres 4.1.1 (latest; 3.4.9 chosen), @electric-sql/pglite-socket 0.2.19 README (`pglite-server` CLI, `--max-connections`, `--run`), next-intl 4.15.1, zod 4.6.7, @hookform/resolvers 7.0.6, tsx 4.23.15.