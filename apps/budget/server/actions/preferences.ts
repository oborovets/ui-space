'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

import { LOCALE_COOKIE } from '@/i18n/config';
import type { ActionResult } from '@/lib/action-result';
import { localeSchema } from '@/lib/schemas/preferences';

export async function setLocaleAction(input: unknown): Promise<ActionResult> {
  const parsed = localeSchema().safeParse(input);
  if (!parsed.success) return { ok: false, error: 'errors.generic' };

  (await cookies()).set(LOCALE_COOKIE, parsed.data, {
    path: '/',
    maxAge: 31_536_000,
    sameSite: 'lax',
  });
  revalidatePath('/', 'layout');
  return { ok: true, data: undefined };
}
