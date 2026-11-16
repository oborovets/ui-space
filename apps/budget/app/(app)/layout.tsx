import type { ReactNode } from 'react';

import { AppShell } from '@/components/shell/app-shell';
import { TransactionSheetProvider } from '@/components/transactions/transaction-sheet-provider';
import { getFormOptions } from '@/server/queries/categories';
import { requireFamily } from '@/server/session';

export default async function AppLayout({ children }: Readonly<{ children: ReactNode }>) {
  const { familyId } = await requireFamily();
  const options = await getFormOptions(familyId);

  return (
    <TransactionSheetProvider options={options}>
      <AppShell>{children}</AppShell>
    </TransactionSheetProvider>
  );
}
