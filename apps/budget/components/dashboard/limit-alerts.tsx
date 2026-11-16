import { Alert, AlertTitle } from '@org/ui';
import { CircleAlert, TriangleAlert } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import type { LimitProgressItem } from '@/components/dashboard/limit-progress';

export async function LimitAlerts({ items }: Readonly<{ items: readonly LimitProgressItem[] }>) {
  const t = await getTranslations('limits');
  const exceeded = items.filter((item) => item.level === 'exceeded');
  const warning = items.filter((item) => item.level === 'warning');
  const list = (group: readonly LimitProgressItem[]) =>
    group.map((item) => t('alert.list', { name: item.label, percent: item.percent })).join(', ');

  if (exceeded.length === 0 && warning.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {exceeded.length > 0 ? (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertTitle>{t('alert.exceededTitle', { list: list(exceeded) })}</AlertTitle>
        </Alert>
      ) : null}
      {warning.length > 0 ? (
        <Alert>
          <TriangleAlert />
          <AlertTitle>{t('alert.warningTitle', { list: list(warning) })}</AlertTitle>
        </Alert>
      ) : null}
    </div>
  );
}
