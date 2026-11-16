import { Button } from '@org/ui';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export default async function NotFound() {
  const t = await getTranslations();

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-2xl font-semibold">{t('errors.notFound')}</h1>
      <Button asChild>
        <Link href="/dashboard">{t('nav.dashboard')}</Link>
      </Button>
    </main>
  );
}
