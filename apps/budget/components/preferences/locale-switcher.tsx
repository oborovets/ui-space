'use client';

import { RadioGroup, Select } from '@org/ui';
import { useRouter } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { isLocale, locales } from '@/i18n/config';
import type { Locale } from '@/i18n/config';
import { setLocaleAction } from '@/server/actions/preferences';

const LABELS: Record<Locale, string> = { uk: 'Українська', en: 'English' };

export function LocaleSwitcher({
  className,
  variant = 'select',
}: Readonly<{ className?: string; variant?: 'select' | 'radio' }>) {
  const locale = useLocale();
  const t = useTranslations('settings');
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const options = locales.map((value) => ({ value, label: LABELS[value] }));

  function change(value: string) {
    if (!isLocale(value)) return;
    startTransition(async () => {
      await setLocaleAction(value);
      router.refresh();
    });
  }

  if (variant === 'radio') {
    return (
      <RadioGroup
        className={className}
        aria-label={t('language')}
        value={locale}
        disabled={pending}
        options={options}
        onValueChange={change}
      />
    );
  }

  return (
    <Select
      className={className}
      aria-label={t('language')}
      size="sm"
      value={locale}
      disabled={pending}
      options={options}
      onValueChange={change}
    />
  );
}
