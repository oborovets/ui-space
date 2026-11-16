import { useTranslations } from 'next-intl';

import type { Locale } from '@/i18n/config';
import { formatMoney } from '@/lib/format';

const PREFIX = { income: '+', expense: '−' } as const;

export function MoneyText({
  amount,
  locale,
  type,
}: Readonly<{ amount: number; locale: Locale; type?: 'income' | 'expense' }>) {
  const t = useTranslations('transactions');
  const prefix = (type && PREFIX[type]) ?? '';

  return (
    <span className="whitespace-nowrap tabular-nums">
      {type ? <span className="sr-only">{t(type)}: </span> : null}
      {prefix}
      {formatMoney(amount, locale)}
    </span>
  );
}
