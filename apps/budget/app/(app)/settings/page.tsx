import { Card, CardContent, CardHeader, CardTitle } from '@org/ui';
import { ChevronRight } from 'lucide-react';
import { cookies } from 'next/headers';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

import { LocaleSwitcher } from '@/components/preferences/locale-switcher';
import { SignOutButton } from '@/components/preferences/sign-out-button';
import { ThemeSwitcher } from '@/components/preferences/theme-switcher';
import { PageHeader } from '@/components/shell/page-header';
import { parseTheme, THEME_COOKIE } from '@/lib/theme';
import { getSession } from '@/server/session';

export async function generateMetadata() {
  const t = await getTranslations('settings');
  return { title: t('title') };
}

export default async function SettingsPage() {
  const t = await getTranslations();
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  const session = await getSession();

  const links = [
    { href: '/settings/members', label: t('members.title') },
    { href: '/settings/categories', label: t('categories.title') },
    { href: '/settings/limits', label: t('limits.title') },
  ] as const;

  return (
    <div className="flex flex-col gap-4">
      <PageHeader title={t('settings.title')} />
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h2>{t('settings.language')}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <LocaleSwitcher variant="radio" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h2>{t('settings.theme')}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ThemeSwitcher initial={theme} />
        </CardContent>
      </Card>
      <Card>
        <CardContent>
          <ul className="divide-y">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="flex min-h-12 items-center justify-between gap-2 font-medium"
                >
                  {link.label}
                  <ChevronRight className="size-5" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h2>{t('settings.account')}</h2>
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center justify-between gap-3">
          <p className="min-w-0 truncate">{session?.user.email}</p>
          <SignOutButton />
        </CardContent>
      </Card>
    </div>
  );
}
