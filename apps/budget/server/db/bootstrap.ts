import { eq } from 'drizzle-orm';

import { DEFAULT_CATEGORIES } from '@/lib/default-categories';
import type { Db } from '@/server/db';
import { categories, families, members } from '@/server/db/schema';

export async function bootstrapFamily(
  db: Db,
  { userId, memberName }: { userId: string; memberName: string },
): Promise<string> {
  return db.transaction(async (tx) => {
    const inserted = await tx
      .insert(families)
      .values({ userId })
      .onConflictDoNothing({ target: families.userId })
      .returning({ id: families.id });

    const created = inserted[0];
    if (!created) {
      const existing = await tx
        .select({ id: families.id })
        .from(families)
        .where(eq(families.userId, userId))
        .limit(1);
      const family = existing[0];
      if (!family) throw new Error('Family lookup failed after conflict');
      return family.id;
    }

    await tx.insert(members).values({
      familyId: created.id,
      name: memberName,
      color: 'chart-1',
      sortOrder: 0,
    });
    await tx.insert(categories).values(
      DEFAULT_CATEGORIES.map((category, index) => ({
        familyId: created.id,
        type: category.type,
        key: category.key,
        icon: category.icon,
        color: category.color,
        sortOrder: index,
      })),
    );
    return created.id;
  });
}
