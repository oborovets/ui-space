import { LayoutDashboard, ReceiptText, Settings } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type NavItem = {
  href: '/dashboard' | '/transactions' | '/settings';
  labelKey: 'nav.dashboard' | 'nav.transactions' | 'nav.settings';
  icon: LucideIcon;
};

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { href: '/transactions', labelKey: 'nav.transactions', icon: ReceiptText },
  { href: '/settings', labelKey: 'nav.settings', icon: Settings },
];

export function isActive(pathname: string, href: string): boolean {
  return pathname === href || pathname.startsWith(`${href}/`);
}
