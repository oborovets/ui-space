import 'server-only';

import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { nextCookies } from 'better-auth/next-js';

import { getDb } from '@/server/db';
import { bootstrapFamily } from '@/server/db/bootstrap';
import { account, session, user, verification } from '@/server/db/schema';
import { getEnv, parseOriginList } from '@/server/env';

function createAuth() {
  const env = getEnv();
  return betterAuth({
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    trustedOrigins: [...parseOriginList(env.BETTER_AUTH_TRUSTED_ORIGINS), env.BETTER_AUTH_URL],
    database: drizzleAdapter(getDb(), {
      provider: 'pg',
      schema: { user, session, account, verification },
    }),
    emailAndPassword: {
      enabled: true,
      minPasswordLength: 8,
      maxPasswordLength: 128,
      autoSignIn: true,
      requireEmailVerification: false,
    },
    session: { cookieCache: { enabled: true, maxAge: 300 } },
    databaseHooks: {
      user: {
        create: {
          after: async (created) => {
            await bootstrapFamily(getDb(), { userId: created.id, memberName: created.name });
          },
        },
      },
    },
    plugins: [nextCookies()],
  });
}

export type Auth = ReturnType<typeof createAuth>;

const globalForAuth = globalThis as typeof globalThis & { __budgetAuth?: Auth };

export function getAuth(): Auth {
  globalForAuth.__budgetAuth ??= createAuth();
  return globalForAuth.__budgetAuth;
}
