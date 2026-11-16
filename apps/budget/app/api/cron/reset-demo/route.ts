import { createHash, timingSafeEqual } from 'node:crypto';

import { todayIso } from '@/lib/dates';
import { getDb } from '@/server/db';
import { resetDemoFamily } from '@/server/db/demo';
import { getEnv } from '@/server/env';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function digest(value: string): Buffer {
  return createHash('sha256').update(value).digest();
}

export async function GET(request: Request): Promise<Response> {
  const env = getEnv();
  if (!env.CRON_SECRET) return new Response(null, { status: 404 });

  const expected = digest(`Bearer ${env.CRON_SECRET}`);
  const received = digest(request.headers.get('authorization') ?? '');
  if (!timingSafeEqual(expected, received)) {
    return Response.json({ ok: false }, { status: 401 });
  }

  const transactions = await resetDemoFamily(getDb(), { today: todayIso(env.APP_TIME_ZONE) });
  return Response.json({ ok: true, transactions });
}
