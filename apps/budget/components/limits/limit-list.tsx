'use client';

import { Button, toast } from '@org/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';

import { LimitFormDialog } from '@/components/limits/limit-form-dialog';
import type { LimitFormTarget } from '@/components/limits/limit-form-dialog';
import { defaultLocale, isLocale } from '@/i18n/config';
import { formatMoney } from '@/lib/format';
import { deleteLimitAction } from '@/server/actions/limits';

export type LimitRow = {
  categoryId: string | null;
  label: string;
  amount: number | null;
};

export function LimitList({ rows }: Readonly<{ rows: readonly LimitRow[] }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const [target, setTarget] = useState<LimitFormTarget | null>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const lastTrigger = useRef<string>('total');

  async function remove(row: LimitRow) {
    const result = await deleteLimitAction({ categoryId: row.categoryId });
    if (!result.ok) toast(t(result.error as 'errors.generic'));
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-muted-foreground">{t('limits.monthLabel')}</p>
      <ul className="divide-y rounded-lg border">
        {rows.map((row) => {
          const id = row.categoryId ?? 'total';
          return (
            <li key={id} className="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{row.label}</p>
                <p className="text-sm text-muted-foreground">
                  {row.amount === null ? '—' : formatMoney(row.amount, locale)}
                </p>
              </div>
              <Button
                ref={(el) => {
                  if (el) triggers.current.set(id, el);
                  else triggers.current.delete(id);
                }}
                variant="outline"
                size="sm"
                aria-label={`${t('limits.setLimit')}: ${row.label}`}
                onClick={() => {
                  lastTrigger.current = id;
                  setTarget({
                    categoryId: row.categoryId,
                    label: row.label,
                    amount: row.amount,
                  });
                }}
              >
                {t('limits.setLimit')}
              </Button>
              {row.amount === null ? null : (
                <Button
                  variant="ghost"
                  size="sm"
                  aria-label={`${t('limits.removeLimit')}: ${row.label}`}
                  onClick={() => {
                    void remove(row);
                  }}
                >
                  {t('limits.removeLimit')}
                </Button>
              )}
            </li>
          );
        })}
      </ul>
      <LimitFormDialog
        target={target}
        onOpenChange={(open) => {
          if (!open) setTarget(null);
        }}
        onCloseAutoFocus={(event) => {
          const el = triggers.current.get(lastTrigger.current);
          if (el) {
            event.preventDefault();
            el.focus();
          }
        }}
      />
    </div>
  );
}
