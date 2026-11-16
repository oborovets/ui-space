import { Card, CardContent, CardDescription, CardHeader, CardTitle, EmptyState } from '@org/ui';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

import { BalanceChart } from '@/components/dashboard/balance-chart';
import { DashboardPeriod } from '@/components/dashboard/dashboard-period';
import { ExpensesByCategoryChart } from '@/components/dashboard/expenses-by-category-chart';
import { ExpensesByMemberChart } from '@/components/dashboard/expenses-by-member-chart';
import { IncomeExpenseChart } from '@/components/dashboard/income-expense-chart';
import { KpiCards } from '@/components/dashboard/kpi-cards';
import { LimitAlerts } from '@/components/dashboard/limit-alerts';
import { LimitProgress } from '@/components/dashboard/limit-progress';
import type { LimitProgressItem } from '@/components/dashboard/limit-progress';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { PageHeader } from '@/components/shell/page-header';
import { AddTransactionButton } from '@/components/transactions/add-transaction-button';
import { monthOf, monthRange, todayIso } from '@/lib/dates';
import { categoryLabel } from '@/lib/display';
import { parsePeriod } from '@/lib/period';
import type { RawSearchParams } from '@/lib/schemas/filters';
import { getAppTimeZone } from '@/server/env';
import { listCategories } from '@/server/queries/categories';
import {
  getBalance,
  getBalanceSeries,
  getExpensesByCategory,
  getExpensesByMember,
  getMonthlyIncomeExpense,
  getPeriodTotals,
  getRecentTransactions,
} from '@/server/queries/dashboard';
import { getLimitStatuses } from '@/server/queries/limits';
import { requireFamily } from '@/server/session';

const TOP_CATEGORIES = 5;

export async function generateMetadata() {
  const t = await getTranslations('nav');
  return { title: t('dashboard') };
}

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function DashboardPage({ searchParams }: PageProps<'/dashboard'>) {
  const { familyId } = await requireFamily();
  const raw: RawSearchParams = await searchParams;
  const today = todayIso(getAppTimeZone());
  const period = parsePeriod(
    { month: first(raw.month), from: first(raw.from), to: first(raw.to) },
    today,
  );

  const seriesTo = period.to < today ? period.to : today;
  const limitMonth = period.kind === 'month' ? period.month : monthOf(today);
  const limitRange = monthRange(limitMonth);

  const [t, balance, totals, byCategory, monthly, byMember, series, recent, categories, statuses] =
    await Promise.all([
      getTranslations(),
      getBalance(familyId),
      getPeriodTotals(familyId, period.from, period.to),
      getExpensesByCategory(familyId, period.from, period.to),
      getMonthlyIncomeExpense(familyId, monthOf(period.to)),
      getExpensesByMember(familyId, period.from, period.to),
      period.from <= seriesTo ? getBalanceSeries(familyId, period.from, seriesTo) : [],
      getRecentTransactions(familyId, 5),
      listCategories(familyId, { includeArchived: true }),
      getLimitStatuses(familyId, limitRange),
    ]);

  const translate = (key: string) => t(key as 'common.save');
  const labelOf = (item: { key: string | null; name: string | null }) =>
    categoryLabel(item, translate);

  const top = byCategory[0];
  const slices = byCategory.slice(0, TOP_CATEGORIES).map((row, index) => ({
    label: labelOf(row),
    amount: row.total,
    color: `var(--chart-${String((index % 5) + 1)})`,
  }));
  const otherTotal = byCategory.slice(TOP_CATEGORIES).reduce((sum, row) => sum + row.total, 0);
  if (otherTotal > 0) {
    slices.push({
      label: t('dashboard.charts.other'),
      amount: otherTotal,
      color: 'var(--muted-foreground)',
    });
  }

  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const limitItems: LimitProgressItem[] = statuses
    .map((status) => {
      const category = status.categoryId ? categoryById.get(status.categoryId) : undefined;
      const label = category ? labelOf(category) : '—';
      return {
        label: status.categoryId === null ? t('limits.total') : label,
        spent: status.spent,
        limit: status.limit,
        percent: status.percent,
        level: status.level,
      };
    })
    .sort((a, b) => b.percent - a.percent);

  const isEmpty = totals.income === 0 && totals.expense === 0;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title={t('dashboard.title')} />
      <DashboardPeriod today={today} />
      <LimitAlerts items={limitItems} />
      <KpiCards
        balance={balance}
        income={totals.income}
        expense={totals.expense}
        topCategory={top ? { label: labelOf(top), amount: top.total } : null}
      />
      {isEmpty ? (
        <Card>
          <CardContent>
            <EmptyState titleAs="h2" title={t('dashboard.noData')}>
              <AddTransactionButton />
            </EmptyState>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {slices.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle asChild>
                  <h2>{t('dashboard.charts.byCategory')}</h2>
                </CardTitle>
                <CardDescription>{t('dashboard.charts.byCategoryDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <ExpensesByCategoryChart slices={slices} />
              </CardContent>
            </Card>
          ) : null}
          <Card>
            <CardHeader>
              <CardTitle asChild>
                <h2>{t('dashboard.charts.incomeVsExpense')}</h2>
              </CardTitle>
              <CardDescription>{t('dashboard.charts.incomeVsExpenseDesc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <IncomeExpenseChart data={monthly} />
            </CardContent>
          </Card>
          {byMember.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle asChild>
                  <h2>{t('dashboard.charts.byMember')}</h2>
                </CardTitle>
                <CardDescription>{t('dashboard.charts.byMemberDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <ExpensesByMemberChart
                  data={byMember.map((row) => ({
                    name: row.name,
                    amount: row.total,
                    color: `var(--${row.color})`,
                  }))}
                />
              </CardContent>
            </Card>
          ) : null}
          {series.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle asChild>
                  <h2>{t('dashboard.charts.balanceOverTime')}</h2>
                </CardTitle>
                <CardDescription>{t('dashboard.charts.balanceOverTimeDesc')}</CardDescription>
              </CardHeader>
              <CardContent>
                <BalanceChart data={series} />
              </CardContent>
            </Card>
          ) : null}
        </div>
      )}
      {limitItems.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle asChild>
              <h2>{t('limits.title')}</h2>
            </CardTitle>
            <CardDescription>
              <Link href="/settings/limits" className="underline">
                {t('limits.setLimit')}
              </Link>
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col gap-4">
              {limitItems.map((item) => (
                <LimitProgress key={item.label} item={item} />
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}
      <RecentTransactions rows={recent} />
    </div>
  );
}
