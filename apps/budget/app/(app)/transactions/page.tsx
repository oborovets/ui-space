import { Card, CardContent, EmptyState } from '@org/ui';
import { getLocale, getTranslations } from 'next-intl/server';

import { PageHeader } from '@/components/shell/page-header';
import { AddTransactionButton } from '@/components/transactions/add-transaction-button';
import { Pagination } from '@/components/transactions/pagination';
import { TransactionFilters } from '@/components/transactions/transaction-filters';
import { TransactionList } from '@/components/transactions/transaction-list';
import { isLocale, defaultLocale } from '@/i18n/config';
import { todayIso } from '@/lib/dates';
import { formatMoney } from '@/lib/format';
import { hasPeriodParams, parsePeriod } from '@/lib/period';
import { parseTransactionFilters } from '@/lib/schemas/filters';
import { getAppTimeZone } from '@/server/env';
import { listCategories } from '@/server/queries/categories';
import { listMembers } from '@/server/queries/members';
import { listTransactions } from '@/server/queries/transactions';
import { requireFamily } from '@/server/session';

const PAGE_SIZE = 50;

export async function generateMetadata() {
  const t = await getTranslations('nav');
  return { title: t('transactions') };
}

export default async function TransactionsPage({ searchParams }: PageProps<'/transactions'>) {
  const { familyId } = await requireFamily();
  const filters = parseTransactionFilters(await searchParams);
  const today = todayIso(getAppTimeZone());
  const rawLocale = await getLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const page = filters.page ?? 1;
  const period = hasPeriodParams(filters) ? parsePeriod(filters, today) : null;

  const [t, result, categories, members] = await Promise.all([
    getTranslations(),
    listTransactions(
      familyId,
      {
        type: filters.type,
        categoryId: filters.category,
        memberId: filters.member,
        from: period?.from,
        to: period?.to,
      },
      { page, pageSize: PAGE_SIZE },
    ),
    listCategories(familyId, { includeArchived: true }),
    listMembers(familyId, { includeArchived: true }),
  ]);
  const totalPages = Math.max(1, Math.ceil(result.total / PAGE_SIZE));

  return (
    <div className="flex flex-col gap-4">
      <PageHeader
        title={t('transactions.title')}
        action={<AddTransactionButton className="hidden md:inline-flex" />}
      />
      <p className="text-sm text-muted-foreground">
        {t('transactions.income')}: +{formatMoney(result.income, locale)} ·{' '}
        {t('transactions.expense')}: −{formatMoney(result.expense, locale)} ·{' '}
        {t('transactions.count', { count: result.total })}
      </p>
      <TransactionFilters
        today={today}
        categories={categories.map((c) => ({
          id: c.id,
          type: c.type,
          key: c.key,
          name: c.name,
        }))}
        members={members.map((m) => ({ id: m.id, name: m.name }))}
      />
      {result.rows.length === 0 ? (
        <Card>
          <CardContent>
            <EmptyState
              titleAs="h2"
              title={t('transactions.empty')}
              description={t('transactions.emptyHint')}
            >
              <AddTransactionButton />
            </EmptyState>
          </CardContent>
        </Card>
      ) : (
        <TransactionList rows={result.rows} />
      )}
      <Pagination
        page={page}
        totalPages={totalPages}
        params={{
          type: filters.type,
          category: filters.category,
          member: filters.member,
          month: filters.month,
          from: filters.from,
          to: filters.to,
        }}
      />
    </div>
  );
}
