import 'server-only';

import { eq } from 'drizzle-orm';

import { getDb } from '@/server/db';
import { budgetLimits } from '@/server/db/schema';

export async function listLimits(familyId: string) {
  return getDb()
    .select({
      id: budgetLimits.id,
      categoryId: budgetLimits.categoryId,
      amount: budgetLimits.amount,
    })
    .from(budgetLimits)
    .where(eq(budgetLimits.familyId, familyId));
}
