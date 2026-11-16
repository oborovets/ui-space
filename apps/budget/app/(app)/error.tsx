'use client';

import { Button } from '@org/ui';
import { useTranslations } from 'next-intl';

export default function AppError({ reset }: Readonly<{ error: Error; reset: () => void }>) {
  const t = useTranslations();

  return (
    <div className="flex flex-col items-start gap-4 py-8">
      <h1 className="text-2xl font-semibold">{t('errors.generic')}</h1>
      <Button onClick={reset}>{t('errors.retry')}</Button>
    </div>
  );
}
