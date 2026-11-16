import { Button } from '@org/ui';
import { getTranslations } from 'next-intl/server';

import { signOutAction } from '@/server/actions/auth';

export async function SignOutButton() {
  const t = await getTranslations('auth');

  return (
    <form action={signOutAction}>
      <Button type="submit" variant="outline">
        {t('signOut')}
      </Button>
    </form>
  );
}
