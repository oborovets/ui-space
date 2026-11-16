import { z } from 'zod';

const envSchema = z.object({
  DATABASE_URL: z.string().min(1),
  DATABASE_POOL_MAX: z.coerce.number().int().min(1).default(1),
  BETTER_AUTH_SECRET: z.string().min(1),
  BETTER_AUTH_URL: z.string().min(1).default('http://localhost:3001'),
  APP_TIME_ZONE: z.string().min(1).default('Europe/Kyiv'),
});

export type Env = z.infer<typeof envSchema>;

let cached: Env | undefined;

export function getEnv(): Env {
  cached ??= envSchema.parse(process.env);
  return cached;
}

/** Time zone only: safe to read without a database or auth secret (build, i18n). */
export function getAppTimeZone(): string {
  return process.env.APP_TIME_ZONE ?? 'Europe/Kyiv';
}
