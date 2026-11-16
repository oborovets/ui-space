'use server';

import { and, count, eq, isNull, max } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';

import type { ActionResult } from '@/lib/action-result';
import { memberSchema, updateMemberSchema } from '@/lib/schemas/member';
import { getDb } from '@/server/db';
import { members, transactions } from '@/server/db/schema';
import { requireFamily } from '@/server/session';

function done<T>(data: T): ActionResult<T> {
  revalidatePath('/', 'layout');
  return { ok: true, data };
}

function invalid(error: {
  issues: { path: PropertyKey[]; message: string }[];
}): ActionResult<never> {
  const fieldErrors: Partial<Record<string, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path.map(String).join('.');
    fieldErrors[key] ??= issue.message;
  }
  return { ok: false, error: 'errors.generic', fieldErrors };
}

async function activeCount(familyId: string): Promise<number> {
  const [row] = await getDb()
    .select({ n: count() })
    .from(members)
    .where(and(eq(members.familyId, familyId), isNull(members.archivedAt)));
  return row?.n ?? 0;
}

export async function createMemberAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = memberSchema().safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const db = getDb();
  const [row] = await db
    .select({ top: max(members.sortOrder) })
    .from(members)
    .where(eq(members.familyId, familyId));
  await db.insert(members).values({ ...parsed.data, familyId, sortOrder: (row?.top ?? -1) + 1 });
  return done(undefined);
}

export async function updateMemberAction(input: unknown): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsed = updateMemberSchema().safeParse(input);
  if (!parsed.success) return invalid(parsed.error);

  const { id, ...values } = parsed.data;
  const updated = await getDb()
    .update(members)
    .set(values)
    .where(and(eq(members.id, id), eq(members.familyId, familyId)))
    .returning({ id: members.id });
  if (updated.length === 0) return { ok: false, error: 'errors.generic' };
  return done(undefined);
}

export async function restoreMemberAction(id: string): Promise<ActionResult> {
  const { familyId } = await requireFamily();
  const parsedId = updateMemberSchema().shape.id.safeParse(id);
  if (!parsedId.success) return { ok: false, error: 'errors.generic' };

  const updated = await getDb()
    .update(members)
    .set({ archivedAt: null })
    .where(and(eq(members.id, parsedId.data), eq(members.familyId, familyId)))
    .returning({ id: members.id });
  if (updated.length === 0) return { ok: false, error: 'errors.generic' };
  return done(undefined);
}

export async function deleteMemberAction(id: string): Promise<ActionResult<{ archived: boolean }>> {
  const { familyId } = await requireFamily();
  const parsedId = updateMemberSchema().shape.id.safeParse(id);
  if (!parsedId.success) return { ok: false, error: 'errors.generic' };

  const db = getDb();
  const [member] = await db
    .select({ id: members.id, archivedAt: members.archivedAt })
    .from(members)
    .where(and(eq(members.id, parsedId.data), eq(members.familyId, familyId)));
  if (!member) return { ok: false, error: 'errors.generic' };

  if (member.archivedAt === null && (await activeCount(familyId)) <= 1) {
    return { ok: false, error: 'members.lastMemberError' };
  }

  const [used] = await db
    .select({ n: count() })
    .from(transactions)
    .where(and(eq(transactions.familyId, familyId), eq(transactions.memberId, member.id)));

  if ((used?.n ?? 0) > 0) {
    await db
      .update(members)
      .set({ archivedAt: new Date() })
      .where(and(eq(members.id, member.id), eq(members.familyId, familyId)));
    return done({ archived: true });
  }
  await db.delete(members).where(and(eq(members.id, member.id), eq(members.familyId, familyId)));
  return done({ archived: false });
}
