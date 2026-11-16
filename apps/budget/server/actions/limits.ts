'use server';

import { and, eq, isNull } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import type { ActionResult } from '@/lib/action-result';
import { limitSchema } from '@/lib/schemas/limit';
import { getDb } from '@/server/db';
import { budgetLimits, categories } from '@/server/db/schema';
import { requireFamily } from '@/server/session';

const deleteSchema = z.object({ categoryId: z.uuid().nullable() });

export async function upsertLimitAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = limitSchema().safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Partial<Record<string, string>> = {};
    for (const issue of parsed.error.issues) {
      fieldErrors[issue.path.map(String).join('.')] ??= issue.message;
    }
    return { ok: false, error: 'errors.generic', fieldErrors };
  }
  const { categoryId, amount } = parsed.data;

  const db = getDb();
  if (categoryId !== null) {
    const [category] = await db
      .select({ id: categories.id })
      .from(categories)
      .where(
        and(
          eq(categories.id, categoryId),
          eq(categories.familyId, familyId),
          eq(categories.type, 'expense'),
        ),
      );
    if (!category) return { ok: false, error: 'errors.categoryMismatch' };
  }

  await db
    .insert(budgetLimits)
    .values({ familyId, categoryId, amount })
    .onConflictDoUpdate({
      target: [budgetLimits.familyId, budgetLimits.categoryId],
      set: { amount, updatedAt: new Date() },
    });
  revalidatePath('/', 'layout');
  return { ok: true, data: undefined };
}

export async function deleteLimitAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = deleteSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'errors.generic' };

  const { categoryId } = parsed.data;
  await getDb()
    .delete(budgetLimits)
    .where(
      and(
        eq(budgetLimits.familyId, familyId),
        categoryId === null
          ? isNull(budgetLimits.categoryId)
          : eq(budgetLimits.categoryId, categoryId),
      ),
    );
  revalidatePath('/', 'layout');
  return { ok: true, data: undefined };
}
