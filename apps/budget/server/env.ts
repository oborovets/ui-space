import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  DATABASE_POOL_MAX: z.coerce.number().int().min(1).default(1),
  BETTER_AUTH_SECRET: z.string().min(1),
  /** Public base URL. On Vercel it falls back to the production domain, locally to localhost. */
  BETTER_AUTH_URL: z.string().min(1).optional(),
  /** Vercel system variable: production domain without a scheme. */
  VERCEL_PROJECT_PRODUCTION_URL: z.string().min(1).optional(),
  /** Bearer token for /api/cron/*; the cron routes answer 404 when it is not set. */
  CRON_SECRET: z.string().min(1).optional(),
  /** Extra origins allowed to sign in, comma-separated (e.g. the LAN URL for phone testing). */
  BETTER_AUTH_TRUSTED_ORIGINS: z.string().default(''),
  APP_TIME_ZONE: z.string().min(1).default('Europe/Kyiv'),
});

const resolvedEnvSchema = envSchema.transform((env) => ({
  ...env,
  BETTER_AUTH_URL:
    env.BETTER_AUTH_URL ??
    (env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3001'),
}));

export type Env = z.output<typeof resolvedEnvSchema>;

let cached: Env | undefined;

export function getEnv(): Env {
  cached ??= resolvedEnvSchema.parse(process.env);
  return cached;
}

/** Time zone only: safe to read without a database or auth secret (build, i18n). */
export function getAppTimeZone(): string {
  return process.env.APP_TIME_ZONE ?? 'Europe/Kyiv';
}

/** The public demo account is offered only when `DEMO_ENABLED=true`. Needs no database or secret. */
export function isDemoEnabled(): boolean {
  return process.env.DEMO_ENABLED === 'true';
}

/** Parses a comma-separated origin list; shared by auth and next.config. */
export function parseOriginList(value: string | undefined): string[] {
  return (value ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin !== '');
}
