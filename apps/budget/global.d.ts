import type { Locale } from '@/i18n/config';
import type { en } from '@/messages/en';

declare module 'next-intl' {
  // eslint-disable-next-line @typescript-eslint/consistent-type-definitions -- module augmentation requires an interface
  interface AppConfig {
    Locale: Locale;
    Messages: typeof en;
  }
}
