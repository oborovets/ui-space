'use client';

import { ConfirmDialog, toast } from '@org/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useRef, useState } from 'react';

import { RowMenu } from '@/components/shared/row-menu';
import { useTransactionSheet } from '@/components/transactions/transaction-sheet-provider';
import { defaultLocale, isLocale } from '@/i18n/config';
import { categoryLabel } from '@/lib/display';
import { formatMoney } from '@/lib/format';
import { deleteTransactionAction } from '@/server/actions/transactions';
import type { TransactionRow } from '@/server/queries/transactions';

export function TransactionRowActions({ row }: Readonly<{ row: TransactionRow }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const { openEdit } = useTransactionSheet();
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const label = `${categoryLabel(row.category, (key) => t(key as 'common.save'))}, ${formatMoney(row.amount, locale)}`;

  async function confirmDelete() {
    const result = await deleteTransactionAction(row.id);
    if (!result.ok) {
      setError(result.error);
      throw new Error(result.error);
    }
    toast(t('transactions.deleted'));
    setConfirming(false);
  }

  return (
    <>
      <RowMenu
        label={`${t('common.edit')}: ${label}`}
        triggerRef={trigger}
        items={[
          {
            key: 'edit',
            label: t('common.edit'),
            onSelect: () => {
              openEdit(row);
            },
          },
          {
            key: 'delete',
            label: t('common.delete'),
            destructive: true,
            onSelect: () => {
              setError(null);
              setConfirming(true);
            },
          },
        ]}
      />
      <ConfirmDialog
        open={confirming}
        onOpenChange={setConfirming}
        onCloseAutoFocus={(event) => {
          if (trigger.current) {
            event.preventDefault();
            trigger.current.focus();
          }
        }}
        variant="destructive"
        title={t('transactions.deleteTitle')}
        description={t('transactions.deleteDescription')}
        confirmLabel={t('common.delete')}
        cancelLabel={t('common.cancel')}
        onConfirm={confirmDelete}
      >
        <div role="alert">
          {error ? (
            <p className="text-sm text-destructive">{t(error as 'errors.generic')}</p>
          ) : null}
        </div>
      </ConfirmDialog>
    </>
  );
}
