import { z } from 'zod';

import { money } from '@/lib/schemas/money';
import { identity } from '@/lib/schemas/msg';
import type { Msg } from '@/lib/schemas/msg';

export function limitSchema(msg: Msg = identity) {
  return z.object({ categoryId: z.uuid().nullable(), amount: money(msg) });
}
