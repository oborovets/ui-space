import { cookies, headers } from 'next/headers';
import { getRequestConfig } from 'next-intl/server';

import { defaultLocale, isLocale, LOCALE_COOKIE, locales } from '@/i18n/config';
import type { Locale } from '@/i18n/config';
import { en } from '@/messages/en';
import { uk } from '@/messages/uk';
import { getAppTimeZone } from '@/server/env';

function matchAcceptLanguage(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const candidates = header
    .split(',')
    .map((part) => part.split(';')[0]?.trim().toLowerCase().split('-')[0])
    .filter((tag): tag is string => Boolean(tag));
  return locales.find((locale) => candidates.includes(locale));
}

export default getRequestConfig(async () => {
  const fromCookie = (await cookies()).get(LOCALE_COOKIE)?.value;
  const locale: Locale = isLocale(fromCookie)
    ? fromCookie
    : (matchAcceptLanguage((await headers()).get('accept-language')) ?? defaultLocale);

  return {
    locale,
    messages: locale === 'uk' ? uk : en,
    timeZone: getAppTimeZone(),
  };
});
