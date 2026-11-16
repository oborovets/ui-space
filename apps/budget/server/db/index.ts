import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

import * as schema from '@/server/db/schema';
import { getEnv } from '@/server/env';

function createDb() {
  const env = getEnv();
  const client = postgres(env.DATABASE_URL, { max: env.DATABASE_POOL_MAX, prepare: false });
  return drizzle({ client, schema, casing: 'snake_case' });
}

export type Db = ReturnType<typeof createDb>;

const globalForDb = globalThis as typeof globalThis & { __budgetDb?: Db };

export function getDb(): Db {
  globalForDb.__budgetDb ??= createDb();
  return globalForDb.__budgetDb;
}
