import { Skeleton } from '@org/ui';
import { getTranslations } from 'next-intl/server';

export default async function TransactionsLoading() {
  const t = await getTranslations('ui');

  return (
    <div aria-busy="true" className="flex flex-col gap-4">
      <p className="sr-only" role="status">
        {t('loading')}
      </p>
      <Skeleton className="h-9 w-48" />
      <Skeleton className="h-5 w-72" />
      <Skeleton className="h-64 w-full" />
    </div>
  );
}
