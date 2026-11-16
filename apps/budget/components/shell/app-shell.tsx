'use client';

import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { BottomNav } from '@/components/shell/bottom-nav';
import { SidebarNav } from '@/components/shell/sidebar-nav';

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  const t = useTranslations('nav');

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-background px-3 py-2 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:ring-2 focus:ring-ring"
      >
        {t('skipToContent')}
      </a>
      <SidebarNav />
      <main id="main" className="mx-auto max-w-5xl p-4 pb-24 md:p-8 md:pl-68">
        {children}
      </main>
      <BottomNav />
    </>
  );
}
