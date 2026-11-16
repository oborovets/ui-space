import { getTranslations } from 'next-intl/server';

import { SignUpForm } from '@/components/auth/sign-up-form';

export async function generateMetadata() {
  const t = await getTranslations('auth');
  return { title: t('signUp') };
}

export default function SignUpPage() {
  return <SignUpForm />;
}
