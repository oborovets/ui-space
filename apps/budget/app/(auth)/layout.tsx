import { Card, CardContent, CardHeader, CardTitle } from '@org/ui';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { LocaleSwitcher } from '@/components/preferences/locale-switcher';
import { getSession } from '@/server/session';

export default async function AuthLayout({ children }: Readonly<{ children: ReactNode }>) {
  if (await getSession()) redirect('/dashboard');
  const t = await getTranslations('common');

  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="flex-row items-center justify-between gap-2">
          <CardTitle asChild>
            <p>{t('appName')}</p>
          </CardTitle>
          <LocaleSwitcher />
        </CardHeader>
        <CardContent>{children}</CardContent>
      </Card>
    </main>
  );
}
