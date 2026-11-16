'use server';

import { APIError } from 'better-auth/api';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

import type { ActionResult } from '@/lib/action-result';
import { signInSchema, signUpSchema } from '@/lib/schemas/auth';
import { getAuth } from '@/server/auth';
import { DEMO_EMAIL, DEMO_PASSWORD } from '@/server/db/demo';
import { isDemoEnabled } from '@/server/env';

function safeNext(next: string | undefined): string {
  if (next?.startsWith('/') && !next.startsWith('//') && !next.startsWith('/\\')) return next;
  return '/dashboard';
}

export async function signUpAction(input: unknown): Promise<ActionResult> {
  const parsed = signUpSchema().safeParse(input);
  if (!parsed.success) return { ok: false, error: 'errors.generic' };

  try {
    await getAuth().api.signUpEmail({ body: parsed.data, headers: await headers() });
  } catch (error) {
    if (error instanceof APIError) {
      const status = String(error.status);
      const code = (error.body as { code?: string } | undefined)?.code ?? '';
      if (status === 'UNPROCESSABLE_ENTITY' || code.includes('USER_ALREADY_EXISTS')) {
        return { ok: false, error: 'auth.emailTaken' };
      }
    }
    return { ok: false, error: 'errors.generic' };
  }
  redirect('/dashboard');
}

export async function signInAction(input: unknown): Promise<ActionResult> {
  const parsed = signInSchema().safeParse(input);
  if (!parsed.success) return { ok: false, error: 'errors.generic' };
  const { next, ...body } = parsed.data;

  try {
    await getAuth().api.signInEmail({ body, headers: await headers() });
  } catch (error) {
    if (error instanceof APIError) return { ok: false, error: 'auth.invalidCredentials' };
    return { ok: false, error: 'errors.generic' };
  }
  redirect(safeNext(next));
}

export async function signInDemoAction(): Promise<ActionResult> {
  if (!isDemoEnabled()) return { ok: false, error: 'auth.demoUnavailable' };

  try {
    await getAuth().api.signInEmail({
      body: { email: DEMO_EMAIL, password: DEMO_PASSWORD },
      headers: await headers(),
    });
  } catch (error) {
    if (error instanceof APIError) return { ok: false, error: 'auth.demoUnavailable' };
    return { ok: false, error: 'errors.generic' };
  }
  redirect('/dashboard');
}

export async function signOutAction(): Promise<void> {
  await getAuth().api.signOut({ headers: await headers() });
  redirect('/sign-in');
}
