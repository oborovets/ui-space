import { Toaster } from '@org/ui';
import type { Metadata, Viewport } from 'next';
import { cookies } from 'next/headers';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { ThemeSync } from '@/components/preferences/theme-sync';
import { parseTheme, THEME_COOKIE, THEME_SCRIPT } from '@/lib/theme';

import './globals.css';

export async function generateMetadata(): Promise<Metadata> {
  const appName = (await getTranslations('common'))('appName');
  return {
    title: { default: appName, template: `%s · ${appName}` },
    appleWebApp: { capable: true, title: 'Budget', statusBarStyle: 'default' },
  };
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const locale = await getLocale();
  const t = await getTranslations('ui');
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);

  return (
    <html lang={locale} className={theme === 'dark' ? 'dark' : undefined} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="bg-background font-sans text-foreground antialiased">
        <NextIntlClientProvider>
          {children}
          <ThemeSync />
          <Toaster
            containerAriaLabel={t('toasterLabel')}
            mobileOffset={{ bottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}
            toastOptions={{ closeButtonAriaLabel: t('closeLabel') }}
          />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
