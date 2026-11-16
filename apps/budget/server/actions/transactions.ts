'use server';

import { and, eq } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import type { ActionResult } from '@/lib/action-result';
import { monthOf, monthRange } from '@/lib/dates';
import { levelRank } from '@/lib/limits';
import type { LimitCrossing } from '@/lib/limits';
import { transactionSchema, updateTransactionSchema } from '@/lib/schemas/transaction';
import { getDb } from '@/server/db';
import { categories, members, transactions } from '@/server/db/schema';
import { getLimitStatuses } from '@/server/queries/limits';
import { getTransaction } from '@/server/queries/transactions';
import { requireFamily } from '@/server/session';

type Input = z.output<ReturnType<typeof transactionSchema>>;

function invalid(error: z.ZodError): ActionResult<never> {
  const fieldErrors: Partial<Record<string, string>> = {};
  for (const issue of error.issues) {
    fieldErrors[issue.path.map(String).join('.')] ??= issue.message;
  }
  return { ok: false, error: 'errors.generic', fieldErrors };
}

/** Returns an error key when the references are not valid for this family. */
async function checkReferences(
  familyId: string,
  input: Input,
  previous: { categoryId: string; memberId: string } | null,
): Promise<string | null> {
  const db = getDb();
  const [category] = await db
    .select({ type: categories.type, archivedAt: categories.archivedAt })
    .from(categories)
    .where(and(eq(categories.id, input.categoryId), eq(categories.familyId, familyId)));
  const [member] = await db
    .select({ archivedAt: members.archivedAt })
    .from(members)
    .where(and(eq(members.id, input.memberId), eq(members.familyId, familyId)));
  if (!category || !member) return 'errors.generic';
  if (category.type !== input.type) return 'errors.categoryMismatch';
  if (category.archivedAt !== null && previous?.categoryId !== input.categoryId) {
    return 'errors.generic';
  }
  if (member.archivedAt !== null && previous?.memberId !== input.memberId) {
    return 'errors.generic';
  }
  return null;
}

async function statusMap(familyId: string, occurredOn: string) {
  const statuses = await getLimitStatuses(familyId, monthRange(monthOf(occurredOn)));
  return new Map(statuses.map((status) => [status.categoryId, status]));
}

function computeCrossings(
  before: Awaited<ReturnType<typeof statusMap>>,
  after: Awaited<ReturnType<typeof statusMap>>,
  categoryId: string,
): LimitCrossing[] {
  const crossings: LimitCrossing[] = [];
  for (const [key, status] of after) {
    if (key !== null && key !== categoryId) continue;
    if (status.level === 'ok') continue;
    const previousLevel = before.get(key)?.level ?? 'ok';
    if (levelRank(status.level) > levelRank(previousLevel)) {
      crossings.push({
        scope: key === null ? 'total' : 'category',
        categoryId: key,
        level: status.level,
        percent: status.percent,
      });
    }
  }
  return crossings;
}

export async function createTransactionAction(
  input: unknown,
): Promise<ActionResult<{ crossings: LimitCrossing[] }>> {
  const { familyId } = await requireFamily();
  const parsed = transactionSchema().safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const data = parsed.data;

  const referenceError = await checkReferences(familyId, data, null);
  if (referenceError) return { ok: false, error: referenceError };

  const before = data.type === 'expense' ? await statusMap(familyId, data.occurredOn) : null;
  await getDb()
    .insert(transactions)
    .values({ ...data, familyId });
  const after = before ? await statusMap(familyId, data.occurredOn) : null;

  revalidatePath('/', 'layout');
  return {
    ok: true,
    data: { crossings: before && after ? computeCrossings(before, after, data.categoryId) : [] },
  };
}

export async function updateTransactionAction(
  input: unknown,
): Promise<ActionResult<{ crossings: LimitCrossing[] }>> {
  const { familyId } = await requireFamily();
  const parsed = updateTransactionSchema().safeParse(input);
  if (!parsed.success) return invalid(parsed.error);
  const { id, ...data } = parsed.data;

  const existing = await getTransaction(familyId, id);
  if (!existing) return { ok: false, error: 'errors.generic' };
  const referenceError = await checkReferences(familyId, data, existing);
  if (referenceError) return { ok: false, error: referenceError };

  const before = data.type === 'expense' ? await statusMap(familyId, data.occurredOn) : null;
  await getDb()
    .update(transactions)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(transactions.id, id), eq(transactions.familyId, familyId)));
  const after = before ? await statusMap(familyId, data.occurredOn) : null;

  revalidatePath('/', 'layout');
  return {
    ok: true,
    data: { crossings: before && after ? computeCrossings(before, after, data.categoryId) : [] },
  };
}

export async function deleteTransactionAction(id: string): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsedId = z.uuid().safeParse(id);
  if (!parsedId.success) return { ok: false, error: 'errors.generic' };

  const deleted = await getDb()
    .delete(transactions)
    .where(and(eq(transactions.id, parsedId.data), eq(transactions.familyId, familyId)))
    .returning({ id: transactions.id });
  if (deleted.length === 0) return { ok: false, error: 'errors.generic' };

  revalidatePath('/', 'layout');
  return { ok: true, data: undefined };
}
