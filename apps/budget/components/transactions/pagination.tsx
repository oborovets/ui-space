import { Button } from '@org/ui';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export async function Pagination({
  page,
  totalPages,
  params,
}: Readonly<{ page: number; totalPages: number; params: Record<string, string | undefined> }>) {
  const t = await getTranslations('transactions.pagination');
  if (totalPages <= 1) return null;

  function href(target: number): string {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value && key !== 'page') search.set(key, value);
    }
    if (target > 1) search.set('page', String(target));
    const query = search.toString();
    return query ? `/transactions?${query}` : '/transactions';
  }

  return (
    <nav aria-label={t('page', { page })} className="flex items-center justify-between gap-3 pt-6">
      {page > 1 ? (
        <Button asChild variant="outline">
          <Link href={href(page - 1)} rel="prev">
            {t('prev')}
          </Link>
        </Button>
      ) : (
        <Button variant="outline" disabled>
          {t('prev')}
        </Button>
      )}
      <span className="text-sm text-muted-foreground" aria-current="page">
        {t('page', { page })} / {totalPages}
      </span>
      {page < totalPages ? (
        <Button asChild variant="outline">
          <Link href={href(page + 1)} rel="next">
            {t('next')}
          </Link>
        </Button>
      ) : (
        <Button variant="outline" disabled>
          {t('next')}
        </Button>
      )}
    </nav>
  );
}
