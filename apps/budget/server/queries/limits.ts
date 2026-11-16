import 'server-only';

import { eq, sql } from 'drizzle-orm';

import { getLimitLevel } from '@/lib/limits';
import type { LimitLevel } from '@/lib/limits';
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

export type LimitStatus = {
  categoryId: string | null;
  limit: number;
  spent: number;
  level: LimitLevel;
  percent: number;
};

type StatusRow = { category_id: string | null; limit: number; spent: string | number };

export async function getLimitStatuses(
  familyId: string,
  { from, to }: { from: string; to: string },
): Promise<LimitStatus[]> {
  const rows = await getDb().execute<StatusRow>(sql`
    select l.category_id, l.amount as "limit", coalesce(sum(t.amount), 0)::bigint as spent
    from budget_limits l
    left join transactions t on t.family_id = l.family_id and t.type = 'expense'
      and t.occurred_on between ${from}::date and ${to}::date
      and (l.category_id is null or t.category_id = l.category_id)
    where l.family_id = ${familyId}
    group by l.id
  `);
  return rows.map((row) => {
    const spent = Number(row.spent);
    const limit = row.limit;
    return {
      categoryId: row.category_id,
      limit,
      spent,
      level: getLimitLevel(spent, limit),
      percent: Math.floor((spent * 100) / limit),
    };
  });
}
