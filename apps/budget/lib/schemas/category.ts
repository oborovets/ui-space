import { z } from 'zod';

import { ICON_KEYS } from '@/lib/category-icon-keys';
import { CHART_COLORS } from '@/lib/colors';
import { identity } from '@/lib/schemas/msg';
import type { Msg } from '@/lib/schemas/msg';

export function categorySchema(msg: Msg = identity) {
  return z.object({
    type: z.enum(['income', 'expense']),
    name: z
      .string()
      .trim()
      .min(1, msg('validation.nameRequired'))
      .max(40, msg('validation.nameTooLong')),
    icon: z.enum(ICON_KEYS).nullable(),
    color: z.enum(CHART_COLORS),
  });
}

export function updateCategorySchema(msg: Msg = identity) {
  return categorySchema(msg).omit({ type: true }).extend({ id: z.uuid() });
}
