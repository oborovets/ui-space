import { z } from 'zod';

import { money } from '@/lib/schemas/money';
import { identity } from '@/lib/schemas/msg';
import type { Msg } from '@/lib/schemas/msg';

export function transactionSchema(msg: Msg = identity) {
  return z.object({
    type: z.enum(['income', 'expense']),
    amount: money(msg),
    occurredOn: z.iso.date(msg('validation.invalidDate')),
    categoryId: z.uuid(msg('validation.required')),
    memberId: z.uuid(msg('validation.required')),
    note: z
      .string()
      .trim()
      .max(200, msg('validation.noteTooLong'))
      // Nullable so the server can re-parse the client's parsed output (note: null).
      .nullable()
      .transform((value) => (value === null || value === '' ? null : value)),
  });
}

export function updateTransactionSchema(msg: Msg = identity) {
  return transactionSchema(msg).extend({ id: z.uuid() });
}
