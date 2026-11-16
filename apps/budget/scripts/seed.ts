import { hashPassword } from 'better-auth/crypto';
import { and, eq } from 'drizzle-orm';

import { getDb } from '../server/db';
import { bootstrapFamily } from '../server/db/bootstrap';
import { account, budgetLimits, categories, members, user } from '../server/db/schema';

const DEMO_EMAIL = 'demo@budget.local';
const DEMO_PASSWORD = 'demo12345';
const DEMO_NAME = 'Олена';

async function main() {
  const db = getDb();

  await db.delete(user).where(eq(user.email, DEMO_EMAIL));

  const userId = crypto.randomUUID();
  await db.insert(user).values({
    id: userId,
    name: DEMO_NAME,
    email: DEMO_EMAIL,
    emailVerified: true,
  });
  await db.insert(account).values({
    id: crypto.randomUUID(),
    accountId: userId,
    providerId: 'credential',
    userId,
    password: await hashPassword(DEMO_PASSWORD),
  });

  const familyId = await bootstrapFamily(db, { userId, memberName: DEMO_NAME });

  await db.insert(members).values([
    { familyId, name: 'Андрій', color: 'chart-2', sortOrder: 1 },
    { familyId, name: 'Софія', color: 'chart-3', sortOrder: 2 },
  ]);

  const categoryId = async (key: string): Promise<string> => {
    const [row] = await db
      .select({ id: categories.id })
      .from(categories)
      .where(and(eq(categories.familyId, familyId), eq(categories.key, key)));
    if (!row) throw new Error(`Missing default category ${key}`);
    return row.id;
  };
  await db.insert(budgetLimits).values([
    { familyId, categoryId: null, amount: 4_000_000 },
    { familyId, categoryId: await categoryId('groceries'), amount: 1_200_000 },
    { familyId, categoryId: await categoryId('dining'), amount: 300_000 },
    { familyId, categoryId: await categoryId('transport'), amount: 200_000 },
  ]);

  console.warn(`Seeded demo account: ${DEMO_EMAIL} / ${DEMO_PASSWORD}`);
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
