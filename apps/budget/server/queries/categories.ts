import 'server-only';

import { and, asc, eq, isNull } from 'drizzle-orm';

import { getDb } from '@/server/db';
import { categories } from '@/server/db/schema';
import { listMembers } from '@/server/queries/members';

export async function listCategories(
  familyId: string,
  { type, includeArchived }: { type?: 'income' | 'expense'; includeArchived: boolean },
) {
  return getDb()
    .select({
      id: categories.id,
      type: categories.type,
      key: categories.key,
      name: categories.name,
      icon: categories.icon,
      color: categories.color,
      archivedAt: categories.archivedAt,
    })
    .from(categories)
    .where(
      and(
        eq(categories.familyId, familyId),
        type ? eq(categories.type, type) : undefined,
        includeArchived ? undefined : isNull(categories.archivedAt),
      ),
    )
    .orderBy(asc(categories.sortOrder), asc(categories.createdAt));
}

export async function getFormOptions(familyId: string) {
  const [activeMembers, activeCategories] = await Promise.all([
    listMembers(familyId, { includeArchived: false }),
    listCategories(familyId, { includeArchived: false }),
  ]);
  return { members: activeMembers, categories: activeCategories };
}
