'use server';

import { and, eq, max } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

import type { ActionResult } from '@/lib/action-result';
import { categorySchema, updateCategorySchema } from '@/lib/schemas/category';
import { getDb } from '@/server/db';
import { categories } from '@/server/db/schema';
import { requireFamily } from '@/server/session';

const archiveSchema = z.object({ id: z.uuid(), archived: z.boolean() });

function done(): ActionResult {
  revalidatePath('/', 'layout');
  return { ok: true, data: undefined };
}

function invalid(error: { issues: { path: PropertyKey[]; message: string }[] }): ActionResult {
  const fieldErrors: Partial<Record<string, string>> = {};
  for (const issue of error.issues) {
    fieldErrors[issue.path.map(String).join('.')] ??= issue.message;
  }
  return { ok: false, error: 'errors.generic', fieldErrors };
}

export async function createCategoryAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = categorySchema().safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const db = getDb();
  const [row] = await db
    .select({ top: max(categories.sortOrder) })
    .from(categories)
    .where(eq(categories.familyId, familyId));
  await db.insert(categories).values({
    ...parsed.data,
    familyId,
    key: null,
    sortOrder: (row?.top ?? -1) + 1,
  });
  return done();
}

export async function updateCategoryAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = updateCategorySchema().safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const { id, ...values } = parsed.data;
  const updated = await getDb()
    .update(categories)
    .set(values)
    .where(and(eq(categories.id, id), eq(categories.familyId, familyId)))
    .returning({ id: categories.id });
  if (updated.length === 0) return { ok: false, error: 'errors.generic' };
  return done();
}

export async function setCategoryArchivedAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = archiveSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: 'errors.generic' };

  const updated = await getDb()
    .update(categories)
    .set({ archivedAt: parsed.data.archived ? new Date() : null })
    .where(and(eq(categories.id, parsed.data.id), eq(categories.familyId, familyId)))
    .returning({ id: categories.id });
  if (updated.length === 0) return { ok: false, error: 'errors.generic' };
  return done();
}
