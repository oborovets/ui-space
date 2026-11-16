'use client';

import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@org/ui';
import { useTranslations } from 'next-intl';
import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

import { TransactionForm } from '@/components/transactions/transaction-form';
import type {
  FormOptions,
  TransactionFormTarget,
} from '@/components/transactions/transaction-form';
import { useMediaQuery } from '@/hooks/use-media-query';
import type { TransactionRow } from '@/server/queries/transactions';

type SheetApi = {
  openCreate: (type?: 'income' | 'expense') => void;
  openEdit: (row: TransactionRow) => void;
};

const SheetContext = createContext<SheetApi | null>(null);

export function useTransactionSheet(): SheetApi {
  const api = useContext(SheetContext);
  if (!api) throw new Error('useTransactionSheet must be used inside TransactionSheetProvider');
  return api;
}

export function TransactionSheetProvider({
  options,
  children,
}: Readonly<{ options: FormOptions; children: ReactNode }>) {
  const t = useTranslations('transactions');
  const tUi = useTranslations('ui');
  const desktop = useMediaQuery('(min-width: 768px)');
  const [target, setTarget] = useState<TransactionFormTarget | null>(null);

  const api = useMemo<SheetApi>(
    () => ({
      openCreate: (type = 'expense') => {
        setTarget({ mode: 'create', type });
      },
      openEdit: (row) => {
        setTarget({ mode: 'edit', row });
      },
    }),
    [],
  );

  return (
    <SheetContext value={api}>
      {children}
      <Sheet
        open={target !== null}
        onOpenChange={(open) => {
          if (!open) setTarget(null);
        }}
      >
        <SheetContent
          side={desktop ? 'right' : 'bottom'}
          closeLabel={tUi('closeLabel')}
          aria-describedby={undefined}
          className={desktop ? undefined : 'max-h-[90dvh]'}
        >
          <SheetHeader>
            <SheetTitle>{target?.mode === 'edit' ? t('editTitle') : t('addTitle')}</SheetTitle>
          </SheetHeader>
          {target ? (
            <TransactionForm
              target={target}
              options={options}
              onDone={() => {
                setTarget(null);
              }}
            />
          ) : null}
        </SheetContent>
      </Sheet>
    </SheetContext>
  );
}
