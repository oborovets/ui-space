import 'server-only';

import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { cache } from 'react';

import { getAuth } from '@/server/auth';
import { getDb } from '@/server/db';
import { bootstrapFamily } from '@/server/db/bootstrap';

export const getSession = cache(async () => getAuth().api.getSession({ headers: await headers() }));

export const requireFamily = cache(
  async (): Promise<{ userId: string; userName: string; familyId: string }> => {
    const session = await getSession();
    if (!session) redirect('/sign-in');
    const familyId = await bootstrapFamily(getDb(), {
      userId: session.user.id,
      memberName: session.user.name,
    });
    return { userId: session.user.id, userName: session.user.name, familyId };
  },
);
