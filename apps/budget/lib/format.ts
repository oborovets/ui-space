import { intlLocale } from '@/i18n/config';
import type { Locale } from '@/i18n/config';

const CURRENCY = 'UAH';

export function formatMoney(minor: number, locale: Locale): string {
  return new Intl.NumberFormat(intlLocale[locale], {
    style: 'currency',
    currency: CURRENCY,
  }).format(minor / 100);
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const letters = parts.slice(0, 2).map((part) => Array.from(part)[0] ?? '');
  return letters.join('').toUpperCase();
}
