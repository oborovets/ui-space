import { Badge } from '@org/ui';
import { cn } from '@org/ui/utils';
import { getLocale, getTranslations } from 'next-intl/server';

import { defaultLocale, isLocale } from '@/i18n/config';
import { formatMoney } from '@/lib/format';
import type { LimitLevel } from '@/lib/limits';

export type LimitProgressItem = {
  label: string;
  spent: number;
  limit: number;
  percent: number;
  level: LimitLevel;
};

const BAR_CLASS: Record<LimitLevel, string> = {
  ok: 'bg-primary',
  warning: 'bg-chart-4',
  exceeded: 'bg-destructive',
};

export async function LimitProgress({ item }: Readonly<{ item: LimitProgressItem }>) {
  const t = await getTranslations('limits');
  const rawLocale = await getLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  return (
    <li className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="font-medium">{item.label}</span>
        {item.level === 'ok' ? null : (
          <Badge variant={item.level === 'exceeded' ? 'destructive' : 'secondary'}>
            {t(item.level)}
          </Badge>
        )}
      </div>
      <div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-muted">
        <div
          className={cn('h-full rounded-full', BAR_CLASS[item.level])}
          style={{ width: `${String(Math.min(item.percent, 100))}%` }}
        />
      </div>
      <p className="text-sm text-muted-foreground">
        {t('spentOf', {
          spent: formatMoney(item.spent, locale),
          limit: formatMoney(item.limit, locale),
        })}{' '}
        ({t('percent', { percent: item.percent })})
      </p>
    </li>
  );
}
