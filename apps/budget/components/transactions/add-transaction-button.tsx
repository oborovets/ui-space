'use client';

import { Button } from '@org/ui';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { useTransactionSheet } from '@/components/transactions/transaction-sheet-provider';

export function AddTransactionButton({ className }: Readonly<{ className?: string }>) {
  const t = useTranslations('nav');
  const { openCreate } = useTransactionSheet();

  return (
    <Button
      className={className}
      startIcon={<Plus />}
      onClick={() => {
        openCreate();
      }}
    >
      {t('addTransaction')}
    </Button>
  );
}
