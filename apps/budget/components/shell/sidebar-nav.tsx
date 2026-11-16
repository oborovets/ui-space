'use client';

import { Button } from '@org/ui';
import { cn } from '@org/ui/utils';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';

import { isActive, NAV_ITEMS } from '@/components/shell/nav-items';

export function SidebarNav() {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <nav
      aria-label={t('nav.mainNavLabel')}
      className="fixed inset-y-0 left-0 hidden w-60 flex-col gap-2 border-r bg-background p-4 md:flex"
    >
      <p className="px-3 py-2 text-lg font-semibold">{t('common.appName')}</p>
      <Button asChild startIcon={<Plus />}>
        <Link href="/transactions">{t('nav.addTransaction')}</Link>
      </Button>
      <ul className="mt-2 flex flex-col gap-1">
        {NAV_ITEMS.map(({ href, labelKey, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium',
                  active ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/60',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
                {t(labelKey)}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
