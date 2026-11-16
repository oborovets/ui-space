import { getTranslations } from 'next-intl/server';

import { SignInForm } from '@/components/auth/sign-in-form';
import { DEMO_EMAIL } from '@/server/db/demo';
import { isDemoEnabled } from '@/server/env';

export async function generateMetadata() {
  const t = await getTranslations('auth');
  return { title: t('signIn') };
}

export default async function SignInPage({ searchParams }: PageProps<'/sign-in'>) {
  const { next } = await searchParams;
  return (
    <SignInForm
      next={typeof next === 'string' ? next : undefined}
      demoEmail={isDemoEnabled() ? DEMO_EMAIL : undefined}
    />
  );
}
