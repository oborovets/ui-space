'use client';

import { RadioGroup } from '@org/ui';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { parseTheme, THEME_COOKIE } from '@/lib/theme';
import type { Theme } from '@/lib/theme';

function applyTheme(theme: Theme) {
  const dark =
    theme === 'dark' ||
    (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

export function ThemeSwitcher({ initial }: Readonly<{ initial: Theme }>) {
  const t = useTranslations('settings');
  const [theme, setTheme] = useState<Theme>(initial);

  return (
    <RadioGroup
      aria-label={t('theme')}
      value={theme}
      options={[
        { value: 'light', label: t('themeLight') },
        { value: 'dark', label: t('themeDark') },
        { value: 'system', label: t('themeSystem') },
      ]}
      onValueChange={(value) => {
        const next = parseTheme(value);
        setTheme(next);

        document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
        applyTheme(next);
      }}
    />
  );
}
