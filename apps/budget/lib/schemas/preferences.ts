import { z } from 'zod';

import { locales } from '@/i18n/config';

export function localeSchema() {
  return z.enum(locales);
}
