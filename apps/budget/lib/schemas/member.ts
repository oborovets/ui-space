import { z } from 'zod';

import { CHART_COLORS } from '@/lib/colors';
import { identity } from '@/lib/schemas/msg';
import type { Msg } from '@/lib/schemas/msg';

export function memberSchema(msg: Msg = identity) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, msg('validation.nameRequired'))
      .max(40, msg('validation.nameTooLong')),
    color: z.enum(CHART_COLORS),
  });
}

export function updateMemberSchema(msg: Msg = identity) {
  return memberSchema(msg).extend({ id: z.uuid() });
}
