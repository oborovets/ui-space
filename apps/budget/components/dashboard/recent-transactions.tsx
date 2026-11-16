import { Card, CardAction, CardContent, CardHeader, CardTitle } from '@org/ui';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

import { TransactionList } from '@/components/transactions/transaction-list';
import type { TransactionRow } from '@/server/queries/transactions';

export async function RecentTransactions({ rows }: Readonly<{ rows: readonly TransactionRow[] }>) {
  const t = await getTranslations('dashboard');
  if (rows.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle asChild>
          <h2>{t('recent')}</h2>
        </CardTitle>
        <CardAction>
          <Link href="/transactions" className="text-sm underline">
            {t('viewAll')}
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <TransactionList rows={rows} grouped={false} />
      </CardContent>
    </Card>
  );
}
