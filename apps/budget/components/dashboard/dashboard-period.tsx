'use client';

import { Button } from '@org/ui';
import { useRouter, useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { PeriodSelect } from '@/components/shared/period-select';
import type { PeriodParams } from '@/lib/period';

function buildHref(period: PeriodParams): string {
  const search = new URLSearchParams();
  if (period.month) search.set('month', period.month);
  else if (period.from && period.to) {
    search.set('from', period.from);
    search.set('to', period.to);
  }
  const query = search.toString();
  return query ? `/dashboard?${query}` : '/dashboard';
}

export function DashboardPeriod({ today }: Readonly<{ today: string }>) {
  const t = useTranslations();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [draft, setDraft] = useState<PeriodParams | null>(null);

  const fromUrl: PeriodParams = {
    month: searchParams.get('month') ?? undefined,
    from: searchParams.get('from') ?? undefined,
    to: searchParams.get('to') ?? undefined,
  };
  const canApply = Boolean(draft?.from && draft.to);

  return (
    <div className="flex max-w-md flex-col gap-3">
      <PeriodSelect
        today={today}
        value={draft ?? fromUrl}
        onChange={(next) => {
          if (next.month) {
            setDraft(null);
            router.replace(buildHref(next));
          } else {
            setDraft(next);
          }
        }}
      />
      {draft ? (
        <div>
          <Button
            disabled={!canApply}
            onClick={() => {
              router.replace(buildHref(draft));
            }}
          >
            {t('transactions.filters.apply')}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
