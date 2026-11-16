import { z } from 'zod';

import { identity } from '@/lib/schemas/msg';
import type { Msg } from '@/lib/schemas/msg';

export const MAX_AMOUNT = 100_000_000;

/** Integer minor units; accepts `number | null` from AmountField. */
export function money(msg: Msg = identity) {
  return z
    .number()
    .nullable()
    .transform((value, ctx) => {
      if (value === null) {
        ctx.addIssue({ code: 'custom', message: msg('validation.amountRequired') });
        return z.NEVER;
      }
      return value;
    })
    .pipe(
      z
        .number()
        .int()
        .min(1, msg('validation.amountPositive'))
        .max(MAX_AMOUNT, msg('validation.amountTooLarge')),
    );
}
