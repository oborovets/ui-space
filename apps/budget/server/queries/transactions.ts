import 'server-only';

import { and, desc, eq, gte, lte, sql } from 'drizzle-orm';

import { getDb } from '@/server/db';
import { categories, members, transactions } from '@/server/db/schema';

export type TransactionQuery = {
  type?: 'income' | 'expense';
  categoryId?: string;
  memberId?: string;
  from?: string;
  to?: string;
};

export type TransactionRow = {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  occurredOn: string;
  note: string | null;
  categoryId: string;
  memberId: string;
  category: { key: string | null; name: string | null; icon: string | null; color: string };
  member: { name: string; color: string };
};

const selection = {
  id: transactions.id,
  type: transactions.type,
  amount: transactions.amount,
  occurredOn: transactions.occurredOn,
  note: transactions.note,
  categoryId: transactions.categoryId,
  memberId: transactions.memberId,
  categoryKey: categories.key,
  categoryName: categories.name,
  categoryIcon: categories.icon,
  categoryColor: categories.color,
  memberName: members.name,
  memberColor: members.color,
};

function toRow(row: {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  occurredOn: string;
  note: string | null;
  categoryId: string;
  memberId: string;
  categoryKey: string | null;
  categoryName: string | null;
  categoryIcon: string | null;
  categoryColor: string;
  memberName: string;
  memberColor: string;
}): TransactionRow {
  return {
    id: row.id,
    type: row.type,
    amount: row.amount,
    occurredOn: row.occurredOn,
    note: row.note,
    categoryId: row.categoryId,
    memberId: row.memberId,
    category: {
      key: row.categoryKey,
      name: row.categoryName,
      icon: row.categoryIcon,
      color: row.categoryColor,
    },
    member: { name: row.memberName, color: row.memberColor },
  };
}

function conditions(familyId: string, query: TransactionQuery) {
  return and(
    eq(transactions.familyId, familyId),
    query.type ? eq(transactions.type, query.type) : undefined,
    query.categoryId ? eq(transactions.categoryId, query.categoryId) : undefined,
    query.memberId ? eq(transactions.memberId, query.memberId) : undefined,
    query.from ? gte(transactions.occurredOn, query.from) : undefined,
    query.to ? lte(transactions.occurredOn, query.to) : undefined,
  );
}

export async function listTransactions(
  familyId: string,
  query: TransactionQuery,
  { page, pageSize }: { page: number; pageSize: number },
): Promise<{ rows: TransactionRow[]; total: number; income: number; expense: number }> {
  const db = getDb();
  const where = conditions(familyId, query);

  const [rows, [totals]] = await Promise.all([
    db
      .select(selection)
      .from(transactions)
      .innerJoin(categories, eq(categories.id, transactions.categoryId))
      .innerJoin(members, eq(members.id, transactions.memberId))
      .where(where)
      .orderBy(desc(transactions.occurredOn), desc(transactions.createdAt), desc(transactions.id))
      .limit(pageSize)
      .offset((page - 1) * pageSize),
    db
      .select({
        total: sql<number>`count(*)::int`,
        income: sql<string>`coalesce(sum(${transactions.amount}) filter (where ${transactions.type} = 'income'), 0)::bigint`,
        expense: sql<string>`coalesce(sum(${transactions.amount}) filter (where ${transactions.type} = 'expense'), 0)::bigint`,
      })
      .from(transactions)
      .where(where),
  ]);

  return {
    rows: rows.map(toRow),
    total: totals?.total ?? 0,
    income: Number(totals?.income ?? 0),
    expense: Number(totals?.expense ?? 0),
  };
}

export async function getTransaction(familyId: string, id: string) {
  const [row] = await getDb()
    .select({
      id: transactions.id,
      type: transactions.type,
      amount: transactions.amount,
      occurredOn: transactions.occurredOn,
      categoryId: transactions.categoryId,
      memberId: transactions.memberId,
      note: transactions.note,
    })
    .from(transactions)
    .where(and(eq(transactions.id, id), eq(transactions.familyId, familyId)));
  return row ?? null;
}
