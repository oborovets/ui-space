'use client';

import { Button } from '@org/ui';
import { cn } from '@org/ui/utils';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { isActive, NAV_ITEMS } from '@/components/shell/nav-items';
import { useTransactionSheet } from '@/components/transactions/transaction-sheet-provider';

export function BottomNav() {
  const t = useTranslations();
  const pathname = usePathname();
  const { openCreate } = useTransactionSheet();
  const [dashboard, transactions, settings] = NAV_ITEMS;
  const items = [dashboard, transactions, null, settings];

  return (
    <nav
      aria-label={t('nav.mainNavLabel')}
      className="fixed inset-x-0 bottom-0 z-40 border-t bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid grid-cols-4 items-center">
        {items.map((item) => {
          if (!item) {
            return (
              <li key="add" className="flex justify-center">
                <Button
                  size="icon-lg"
                  className="rounded-full"
                  aria-label={t('nav.addTransaction')}
                  onClick={() => {
                    openCreate();
                  }}
                >
                  <Plus aria-hidden="true" />
                </Button>
              </li>
            );
          }
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium',
                  active ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {t(item.labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
