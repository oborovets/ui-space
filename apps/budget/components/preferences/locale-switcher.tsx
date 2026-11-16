'use client';

import { Select } from '@org/ui';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { locales } from '@/i18n/config';
import type { Locale } from '@/i18n/config';
import { setLocaleAction } from '@/server/actions/preferences';

const LABELS: Record<Locale, string> = { uk: 'Українська', en: 'English' };

export function LocaleSwitcher({ className }: Readonly<{ className?: string }>) {
  const locale = useLocale();
  const t = useTranslations('settings');
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Select
      className={className}
      aria-label={t('language')}
      size="sm"
      value={locale}
      disabled={pending}
      options={locales.map((value) => ({ value, label: LABELS[value] }))}
      onValueChange={(value) => {
        startTransition(async () => {
          await setLocaleAction(value);
          router.refresh();
        });
      }}
    />
  );
}
