import { hashPassword } from 'better-auth/crypto';
import { and, eq, inArray } from 'drizzle-orm';

import { addMonths, monthOf, monthRange, todayIso } from '../lib/dates';
import { getDb } from '../server/db';
import { bootstrapFamily } from '../server/db/bootstrap';
import {
  account,
  budgetLimits,
  categories,
  families,
  members,
  transactions,
  user,
} from '../server/db/schema';
import { getAppTimeZone } from '../server/env';

const DEMO_EMAIL = 'demo@budget.local';
const DEMO_PASSWORD = 'demo12345';
const DEMO_NAME = 'Олена';

// Deterministic PRNG (mulberry32).
function createRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Plan = { key: string; count: number; total: number; notes?: readonly string[] };

const EXPENSE_PLAN: readonly Plan[] = [
  { key: 'groceries', count: 7, total: 720_000, notes: ['Сільпо', 'АТБ', 'Ринок', 'Novus'] },
  { key: 'dining', count: 4, total: 250_000, notes: ['Піца', 'Кава з друзями', 'Обід'] },
  { key: 'transport', count: 4, total: 150_000, notes: ['Таксі', 'Метро'] },
  { key: 'housing', count: 1, total: 450_000, notes: ['Комуналка'] },
  { key: 'communication', count: 1, total: 40_000 },
  { key: 'health', count: 2, total: 120_000, notes: ['Аптека'] },
  { key: 'entertainment', count: 2, total: 150_000, notes: ['Кіно'] },
  { key: 'clothing', count: 1, total: 150_000 },
  { key: 'gifts', count: 1, total: 80_000, notes: ['День народження'] },
];

async function buildTransactions(input: {
  familyId: string;
  memberIds: readonly string[];
  olena: string;
  andriy: string;
  categoryId: (key: string) => Promise<string>;
}) {
  const random = createRandom(20261116);
  const pick = <T>(items: readonly T[]): T => items[Math.floor(random() * items.length)] as T;
  const today = todayIso(getAppTimeZone());
  const currentMonth = monthOf(today);
  const todayDay = Number(today.slice(8, 10));
  const ids = new Map<string, string>();
  const idFor = async (key: string) => {
    const cached = ids.get(key);
    if (cached) return cached;
    const id = await input.categoryId(key);
    ids.set(key, id);
    return id;
  };

  const rows: (typeof transactions.$inferInsert)[] = [];
  const dateIn = (month: string, day: number) => {
    const last = Number(monthRange(month).to.slice(8, 10));
    const clamped = Math.min(day, last, month === currentMonth ? todayDay : last);
    return `${month}-${String(clamped).padStart(2, '0')}`;
  };

  for (let offset = 5; offset >= 0; offset--) {
    const month = addMonths(currentMonth, -offset);
    const isCurrent = offset === 0;

    for (const plan of EXPENSE_PLAN) {
      let total = Math.round(plan.total * (0.85 + random() * 0.3));
      // Current month: dining ends above its 3,000 limit and transport at 85% of 2,000.
      if (isCurrent && plan.key === 'dining') total = 342_000;
      if (isCurrent && plan.key === 'transport') total = 170_000;
      const weights = Array.from({ length: plan.count }, () => 0.5 + random());
      const weightSum = weights.reduce((sum, w) => sum + w, 0);
      let remaining = total;
      for (const [index, weight] of weights.entries()) {
        const amount =
          index === weights.length - 1
            ? remaining
            : Math.max(100, Math.round((total * weight) / weightSum / 100) * 100);
        remaining -= amount;
        rows.push({
          familyId: input.familyId,
          type: 'expense',
          amount: Math.max(100, amount),
          occurredOn: dateIn(month, 1 + Math.floor(random() * 28)),
          categoryId: await idFor(plan.key),
          memberId: pick(input.memberIds),
          note: plan.notes && random() < 0.5 ? pick(plan.notes) : null,
        });
      }
    }

    const salary = await idFor('salary');
    for (const [day, memberId, amount] of [
      [5, input.olena, 4_200_000],
      [20, input.andriy, 3_500_000],
    ] as const) {
      const occurredOn = `${month}-${String(day).padStart(2, '0')}`;
      if (occurredOn > today) continue;
      rows.push({
        familyId: input.familyId,
        type: 'income',
        amount,
        occurredOn,
        categoryId: salary,
        memberId,
        note: random() < 0.2 ? 'Зарплата' : null,
      });
    }
  }

  // A few rows today (categories that do not affect the dining/transport scenario).
  const todayRows: [string, number, string | null][] = [
    ['entertainment', 25_000, 'Підписка'],
    ['household', 38_000, null],
    ['other_expense', 12_000, 'Дрібниці'],
  ];
  for (const [key, amount, note] of todayRows) {
    rows.push({
      familyId: input.familyId,
      type: 'expense',
      amount,
      occurredOn: today,
      categoryId: await idFor(key),
      memberId: pick(input.memberIds),
      note,
    });
  }
  return rows;
}

async function main() {
  const db = getDb();

  const [existing] = await db.select({ id: user.id }).from(user).where(eq(user.email, DEMO_EMAIL));
  if (existing) {
    // Transactions reference categories and members with RESTRICT, so they go first.
    await db
      .delete(transactions)
      .where(
        inArray(
          transactions.familyId,
          db.select({ id: families.id }).from(families).where(eq(families.userId, existing.id)),
        ),
      );
    await db.delete(user).where(eq(user.id, existing.id));
  }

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

  const memberRows = await db
    .select({ id: members.id, name: members.name })
    .from(members)
    .where(eq(members.familyId, familyId));
  const memberIds = memberRows.map((row) => row.id);
  const olena = memberRows.find((row) => row.name === DEMO_NAME)?.id ?? memberIds[0];
  const andriy = memberRows.find((row) => row.name === 'Андрій')?.id ?? memberIds[0];
  if (!olena || !andriy) throw new Error('Members missing');

  await db
    .insert(transactions)
    .values(await buildTransactions({ familyId, memberIds, olena, andriy, categoryId }));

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
