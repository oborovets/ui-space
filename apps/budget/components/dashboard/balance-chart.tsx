'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
  XAxis,
  YAxis,
} from '@org/ui';
import type { ChartConfig } from '@org/ui';
import { useLocale, useTranslations } from 'next-intl';

import { defaultLocale, isLocale } from '@/i18n/config';
import { formatDate, formatMoney, formatMoneyCompact } from '@/lib/format';

export type BalanceDay = { day: string; balance: number };

export function BalanceChart({ data }: Readonly<{ data: readonly BalanceDay[] }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const config = {
    balance: { label: t('dashboard.balance'), color: 'var(--chart-1)' },
  } satisfies ChartConfig;

  return (
    <div className="flex flex-col gap-2">
      <ChartContainer
        config={config}
        label={t('dashboard.charts.balanceOverTime')}
        description={t('dashboard.charts.balanceOverTimeDesc')}
        className="aspect-[4/3] w-full sm:aspect-video"
      >
        <AreaChart data={[...data]}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            minTickGap={32}
            tickFormatter={(value: string) => formatDate(value, locale, 'short')}
          />
          <YAxis
            width={56}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value: number) => formatMoneyCompact(value, locale)}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent
                labelFormatter={(value) =>
                  formatDate(typeof value === 'string' ? value : '', locale, 'long')
                }
                valueFormatter={(value) => formatMoney(Number(value), locale)}
              />
            }
          />
          <Area
            dataKey="balance"
            type="monotone"
            stroke="var(--color-balance)"
            fill="var(--color-balance)"
            fillOpacity={0.2}
          />
        </AreaChart>
      </ChartContainer>
      <Table className="sr-only">
        <TableCaption>{t('dashboard.charts.balanceOverTime')}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t('transactions.date')}</TableHead>
            <TableHead>{t('dashboard.balance')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((point) => (
            <TableRow key={point.day}>
              <TableCell>{formatDate(point.day, locale, 'long')}</TableCell>
              <TableCell>{formatMoney(point.balance, locale)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
