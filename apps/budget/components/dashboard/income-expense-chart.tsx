'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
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
import { formatMoney, formatMoneyCompact, formatMonth } from '@/lib/format';

export type MonthPoint = { month: string; income: number; expense: number };

export function IncomeExpenseChart({ data }: Readonly<{ data: readonly MonthPoint[] }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const config = {
    income: { label: t('dashboard.income'), color: 'var(--chart-2)' },
    expense: { label: t('dashboard.expenses'), color: 'var(--chart-5)' },
  } satisfies ChartConfig;

  return (
    <div className="flex flex-col gap-2">
      <ChartContainer
        config={config}
        label={t('dashboard.charts.incomeVsExpense')}
        description={t('dashboard.charts.incomeVsExpenseDesc')}
        className="aspect-[4/3] w-full sm:aspect-video"
      >
        <BarChart data={[...data]}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickFormatter={(value: string) => formatMonth(value, locale, 'short')}
          />
          <YAxis
            width={56}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value: number) => formatMoneyCompact(value, locale)}
          />
          <ChartTooltip
            content={
              <ChartTooltipContent valueFormatter={(value) => formatMoney(Number(value), locale)} />
            }
          />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="income" fill="var(--color-income)" radius={4} />
          <Bar dataKey="expense" fill="var(--color-expense)" radius={4} />
        </BarChart>
      </ChartContainer>
      <Table className="sr-only">
        <TableCaption>{t('dashboard.charts.incomeVsExpense')}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t('period.label')}</TableHead>
            <TableHead>{t('dashboard.income')}</TableHead>
            <TableHead>{t('dashboard.expenses')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((point) => (
            <TableRow key={point.month}>
              <TableCell>{formatMonth(point.month, locale)}</TableCell>
              <TableCell>{formatMoney(point.income, locale)}</TableCell>
              <TableCell>{formatMoney(point.expense, locale)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
