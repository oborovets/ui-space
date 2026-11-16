import type { ReactNode } from 'react';

import { AppShell } from '@/components/shell/app-shell';
import { requireFamily } from '@/server/session';

export default async function AppLayout({ children }: Readonly<{ children: ReactNode }>) {
  await requireFamily();
  return <AppShell>{children}</AppShell>;
}
