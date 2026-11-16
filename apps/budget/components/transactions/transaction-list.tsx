'use client';

import { cn } from '@org/ui/utils';
import { useLocale, useTranslations } from 'next-intl';

import { CategoryIcon } from '@/components/categories/category-icon';
import { MemberAvatar } from '@/components/members/member-avatar';
import { MoneyText } from '@/components/shared/money-text';
import { TransactionRowActions } from '@/components/transactions/transaction-row-actions';
import { useTransactionSheet } from '@/components/transactions/transaction-sheet-provider';
import { defaultLocale, isLocale } from '@/i18n/config';
import { dotClass, parseChartColor } from '@/lib/colors';
import { categoryLabel } from '@/lib/display';
import { formatDate } from '@/lib/format';
import type { TransactionRow } from '@/server/queries/transactions';

function groupByDay(rows: readonly TransactionRow[]) {
  const groups: { day: string; rows: TransactionRow[] }[] = [];
  for (const row of rows) {
    const last = groups[groups.length - 1];
    if (last?.day === row.occurredOn) last.rows.push(row);
    else groups.push({ day: row.occurredOn, rows: [row] });
  }
  return groups;
}

function dayNet(rows: readonly TransactionRow[]): number {
  return rows.reduce((sum, row) => sum + (row.type === 'income' ? row.amount : -row.amount), 0);
}

export function TransactionList({
  rows,
  grouped = true,
}: Readonly<{ rows: readonly TransactionRow[]; grouped?: boolean }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { openEdit } = useTransactionSheet();
  const translate = (key: string) => t(key as 'common.save');

  function renderRow(row: TransactionRow) {
    const color = parseChartColor(row.category.color);
    const label = categoryLabel(row.category, translate);
    return (
      <li key={row.id} className="flex items-center gap-0 pr-1">
        <button
          type="button"
          className="flex min-h-14 min-w-0 flex-1 items-center gap-2 rounded-md px-2 py-2 text-left hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          onClick={() => {
            openEdit(row);
          }}
        >
          <span
            className={cn(
              'flex size-9 shrink-0 items-center justify-center rounded-full text-white',
              dotClass[color],
            )}
          >
            <CategoryIcon icon={row.category.icon} className="size-5" />
          </span>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="line-clamp-2 font-medium break-words">{label}</span>
            <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MemberAvatar
                name={row.member.name}
                color={parseChartColor(row.member.color)}
                size="sm"
              />
              <span className="truncate">
                {row.member.name}
                {row.note ? ` · ${row.note}` : ''}
              </span>
            </span>
          </span>
          <span className="text-sm font-medium">
            <MoneyText amount={row.amount} locale={locale} type={row.type} />
          </span>
        </button>
        <TransactionRowActions row={row} />
      </li>
    );
  }

  if (!grouped) {
    return <ul className="divide-y rounded-lg border">{rows.map(renderRow)}</ul>;
  }

  return (
    <div className="flex flex-col gap-6">
      {groupByDay(rows).map((group) => {
        const net = dayNet(group.rows);
        return (
          <section key={group.day}>
            <h2 className="flex items-baseline justify-between gap-2 px-1 pb-2 text-sm font-semibold">
              <span>{formatDate(group.day, locale, 'long')}</span>
              <span className="font-normal text-muted-foreground">
                <span className="sr-only">{t('transactions.dayTotal')}: </span>
                <MoneyText
                  amount={Math.abs(net)}
                  locale={locale}
                  type={net < 0 ? 'expense' : 'income'}
                />
              </span>
            </h2>
            <ul className="divide-y rounded-lg border">{group.rows.map(renderRow)}</ul>
          </section>
        );
      })}
    </div>
  );
}
