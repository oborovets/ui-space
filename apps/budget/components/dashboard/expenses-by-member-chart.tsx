'use client';

import {
  Bar,
  BarChart,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  LabelList,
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
import { formatMoney } from '@/lib/format';

export type MemberBar = { name: string; amount: number; color: string };

export function ExpensesByMemberChart({ data }: Readonly<{ data: readonly MemberBar[] }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const config = {
    amount: { label: t('dashboard.expenses'), color: 'var(--chart-1)' },
  } satisfies ChartConfig;
  const points = data.map((item) => ({ ...item, fill: item.color }));

  return (
    <div className="flex flex-col gap-2">
      <ChartContainer
        config={config}
        label={t('dashboard.charts.byMember')}
        description={t('dashboard.charts.byMemberDesc')}
        className="aspect-[4/3] w-full sm:aspect-video"
      >
        <BarChart data={points} layout="vertical" margin={{ right: 72 }}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={80} tickLine={false} axisLine={false} />
          <ChartTooltip
            content={
              <ChartTooltipContent
                hideLabel
                valueFormatter={(value) => formatMoney(Number(value), locale)}
              />
            }
          />
          <Bar dataKey="amount" radius={4}>
            <LabelList
              dataKey="amount"
              position="right"
              className="fill-foreground"
              formatter={(value: unknown) => formatMoney(Number(value), locale)}
            />
          </Bar>
        </BarChart>
      </ChartContainer>
      <Table className="sr-only">
        <TableCaption>{t('dashboard.charts.byMember')}</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>{t('transactions.member')}</TableHead>
            <TableHead>{t('dashboard.expenses')}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((item) => (
            <TableRow key={item.name}>
              <TableCell>{item.name}</TableCell>
              <TableCell>{formatMoney(item.amount, locale)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
