import 'server-only';

import { and, asc, eq, isNull } from 'drizzle-orm';

import { getDb } from '@/server/db';
import { members } from '@/server/db/schema';

export async function listMembers(
  familyId: string,
  { includeArchived }: { includeArchived: boolean },
) {
  return getDb()
    .select({
      id: members.id,
      name: members.name,
      color: members.color,
      archivedAt: members.archivedAt,
    })
    .from(members)
    .where(
      includeArchived
        ? eq(members.familyId, familyId)
        : and(eq(members.familyId, familyId), isNull(members.archivedAt)),
    )
    .orderBy(asc(members.sortOrder), asc(members.createdAt));
}
