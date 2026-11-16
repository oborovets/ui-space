import { getTranslations } from 'next-intl/server';

import { DemoEntry } from '@/components/auth/demo-entry';
import { SignUpForm } from '@/components/auth/sign-up-form';
import { DEMO_EMAIL } from '@/server/db/demo';
import { isDemoEnabled } from '@/server/env';

export async function generateMetadata() {
  const t = await getTranslations('auth');
  return { title: t('signUp') };
}

export default function SignUpPage() {
  return (
    <div className="flex flex-col gap-6">
      <SignUpForm />
      {isDemoEnabled() ? (
        <div className="border-t pt-6">
          <DemoEntry email={DEMO_EMAIL} lead />
        </div>
      ) : null}
    </div>
  );
}
