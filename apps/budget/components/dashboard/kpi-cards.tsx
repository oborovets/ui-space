import { Card, CardContent, CardHeader, CardTitle } from '@org/ui';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { defaultLocale, isLocale } from '@/i18n/config';
import { formatMoney } from '@/lib/format';

function Kpi({ title, children }: Readonly<{ title: string; children: ReactNode }>) {
  return (
    <Card>
      <CardHeader>
        <CardTitle asChild>
          <h2 className="text-sm font-medium text-muted-foreground">{title}</h2>
        </CardTitle>
      </CardHeader>
      <CardContent className="text-xl font-semibold break-words tabular-nums">
        {children}
      </CardContent>
    </Card>
  );
}

export async function KpiCards({
  balance,
  income,
  expense,
  topCategory,
}: Readonly<{
  balance: number;
  income: number;
  expense: number;
  topCategory: { label: string; amount: number } | null;
}>) {
  const t = await getTranslations('dashboard');
  const rawLocale = await getLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;

  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      <Kpi title={t('balance')}>{formatMoney(balance, locale)}</Kpi>
      <Kpi title={t('income')}>{formatMoney(income, locale)}</Kpi>
      <Kpi title={t('expenses')}>{formatMoney(expense, locale)}</Kpi>
      <Kpi title={t('topCategory')}>
        {topCategory ? (
          <>
            <span className="block text-base">{topCategory.label}</span>
            <span className="block text-sm font-normal">
              {formatMoney(topCategory.amount, locale)}
            </span>
          </>
        ) : (
          '—'
        )}
      </Kpi>
    </div>
  );
}
