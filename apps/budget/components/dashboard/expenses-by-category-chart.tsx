'use client';

import { ChartContainer, ChartTooltip, ChartTooltipContent, Pie, PieChart } from '@org/ui';
import type { ChartConfig } from '@org/ui';
import { useLocale, useTranslations } from 'next-intl';

import { defaultLocale, isLocale } from '@/i18n/config';
import { formatMoney, formatPercent } from '@/lib/format';

export type CategorySlice = { label: string; amount: number; color: string };

export function ExpensesByCategoryChart({
  slices,
}: Readonly<{ slices: readonly CategorySlice[] }>) {
  const t = useTranslations('dashboard.charts');
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const total = slices.reduce((sum, slice) => sum + slice.amount, 0);

  const config: ChartConfig = {};
  const data = slices.map((slice, index) => {
    const key = `c${String(index)}`;
    config[key] = { label: slice.label, color: slice.color };
    return { name: key, amount: slice.amount, fill: `var(--color-${key})` };
  });

  return (
    <div className="flex flex-col gap-4">
      <ChartContainer
        config={config}
        label={t('byCategory')}
        description={t('byCategoryDesc')}
        className="mx-auto aspect-square max-h-64 w-full"
      >
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                nameKey="name"
                hideLabel
                valueFormatter={(value) => formatMoney(Number(value), locale)}
              />
            }
          />
          <Pie data={data} dataKey="amount" nameKey="name" innerRadius={55} strokeWidth={2} />
        </PieChart>
      </ChartContainer>
      <ul className="flex flex-col gap-2 text-sm">
        {slices.map((slice) => (
          <li key={slice.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-3 shrink-0 rounded-full"
              style={{ backgroundColor: slice.color }}
            />
            <span className="min-w-0 flex-1 break-words">{slice.label}</span>
            <span className="whitespace-nowrap tabular-nums">
              {formatMoney(slice.amount, locale)}
            </span>
            <span className="w-12 text-right whitespace-nowrap text-muted-foreground tabular-nums">
              {formatPercent(slice.amount / total, locale)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
