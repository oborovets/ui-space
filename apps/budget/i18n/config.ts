export const locales = ['uk', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'uk';

export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const intlLocale: Record<Locale, string> = { uk: 'uk-UA', en: 'en-US' };

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}
