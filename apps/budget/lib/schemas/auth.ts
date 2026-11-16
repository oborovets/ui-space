import { z } from 'zod';

import { identity } from '@/lib/schemas/msg';
import type { Msg } from '@/lib/schemas/msg';

export function signUpSchema(msg: Msg = identity) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(1, msg('validation.nameRequired'))
      .max(60, msg('validation.nameTooLong')),
    email: z.email(msg('validation.emailInvalid')),
    password: z
      .string()
      .min(8, msg('validation.passwordTooShort'))
      .max(128, msg('validation.passwordTooShort')),
  });
}

export function signInSchema(msg: Msg = identity) {
  return z.object({
    email: z.email(msg('validation.emailInvalid')),
    password: z.string().min(1, msg('validation.required')),
    next: z.string().optional(),
  });
}
