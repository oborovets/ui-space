import 'server-only';

import { sql } from 'drizzle-orm';

import { getDb } from '@/server/db';
import { listTransactions } from '@/server/queries/transactions';

export type CategoryTotal = {
  categoryId: string;
  key: string | null;
  name: string | null;
  icon: string | null;
  color: string;
  total: number;
};

export type MemberTotal = { memberId: string; name: string; color: string; total: number };

export type MonthTotals = { month: string; income: number; expense: number };

export type BalancePoint = { day: string; balance: number };

type Row = Record<string, string | number | null>;

export async function getBalance(familyId: string): Promise<number> {
  const rows = await getDb().execute<Row>(sql`
    select coalesce(sum(case when type = 'income' then amount else -amount end), 0)::bigint as balance
    from transactions where family_id = ${familyId}
  `);
  return Number(rows[0]?.balance ?? 0);
}

export async function getPeriodTotals(
  familyId: string,
  from: string,
  to: string,
): Promise<{ income: number; expense: number }> {
  const rows = await getDb().execute<Row>(sql`
    select
      coalesce(sum(amount) filter (where type = 'income'), 0)::bigint as income,
      coalesce(sum(amount) filter (where type = 'expense'), 0)::bigint as expense
    from transactions
    where family_id = ${familyId} and occurred_on between ${from}::date and ${to}::date
  `);
  return { income: Number(rows[0]?.income ?? 0), expense: Number(rows[0]?.expense ?? 0) };
}

/** All expense categories of the period, largest first (top-N merging happens in the UI layer). */
export async function getExpensesByCategory(
  familyId: string,
  from: string,
  to: string,
): Promise<CategoryTotal[]> {
  const rows = await getDb().execute<Row>(sql`
    select c.id as category_id, c.key, c.name, c.icon, c.color, sum(t.amount)::bigint as total
    from transactions t
    join categories c on c.id = t.category_id
    where t.family_id = ${familyId} and t.type = 'expense'
      and t.occurred_on between ${from}::date and ${to}::date
    group by c.id
    order by total desc, c.id
  `);
  return rows.map((row) => ({
    categoryId: String(row.category_id),
    key: row.key === null ? null : String(row.key),
    name: row.name === null ? null : String(row.name),
    icon: row.icon === null ? null : String(row.icon),
    color: String(row.color),
    total: Number(row.total),
  }));
}

export async function getMonthlyIncomeExpense(
  familyId: string,
  endMonth: string,
): Promise<MonthTotals[]> {
  const rows = await getDb().execute<Row>(sql`
    with months as (
      select generate_series(
        date_trunc('month', ${`${endMonth}-01`}::date) - interval '5 months',
        date_trunc('month', ${`${endMonth}-01`}::date),
        interval '1 month'
      )::date as m
    )
    select to_char(m, 'YYYY-MM') as month,
      coalesce(sum(t.amount) filter (where t.type = 'income'), 0)::bigint as income,
      coalesce(sum(t.amount) filter (where t.type = 'expense'), 0)::bigint as expense
    from months
    left join transactions t on t.family_id = ${familyId}
      and t.occurred_on >= m and t.occurred_on < (m + interval '1 month')
    group by m
    order by m
  `);
  return rows.map((row) => ({
    month: String(row.month),
    income: Number(row.income),
    expense: Number(row.expense),
  }));
}

export async function getExpensesByMember(
  familyId: string,
  from: string,
  to: string,
): Promise<MemberTotal[]> {
  const rows = await getDb().execute<Row>(sql`
    select m.id as member_id, m.name, m.color, sum(t.amount)::bigint as total
    from transactions t
    join members m on m.id = t.member_id
    where t.family_id = ${familyId} and t.type = 'expense'
      and t.occurred_on between ${from}::date and ${to}::date
    group by m.id
    order by total desc, m.id
  `);
  return rows.map((row) => ({
    memberId: String(row.member_id),
    name: String(row.name),
    color: String(row.color),
    total: Number(row.total),
  }));
}

export async function getBalanceSeries(
  familyId: string,
  from: string,
  to: string,
): Promise<BalancePoint[]> {
  const rows = await getDb().execute<Row>(sql`
    with days as (
      select d::date as day from generate_series(${from}::date, ${to}::date, interval '1 day') d
    ),
    net as (
      select occurred_on as day, sum(case when type = 'income' then amount else -amount end) as net
      from transactions
      where family_id = ${familyId} and occurred_on between ${from}::date and ${to}::date
      group by occurred_on
    ),
    opening as (
      select coalesce(sum(case when type = 'income' then amount else -amount end), 0) as v
      from transactions where family_id = ${familyId} and occurred_on < ${from}::date
    )
    select to_char(days.day, 'YYYY-MM-DD') as day,
      ((select v from opening) + sum(coalesce(net.net, 0)) over (order by days.day))::bigint as balance
    from days left join net on net.day = days.day
    order by days.day
  `);
  return rows.map((row) => ({ day: String(row.day), balance: Number(row.balance) }));
}

export async function getRecentTransactions(familyId: string, limit: number) {
  const { rows } = await listTransactions(familyId, {}, { page: 1, pageSize: limit });
  return rows;
}
