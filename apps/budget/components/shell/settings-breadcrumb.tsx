import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@org/ui';
import Link from 'next/link';
import { getTranslations } from 'next-intl/server';

export async function SettingsBreadcrumb({ current }: Readonly<{ current: string }>) {
  const t = await getTranslations();

  return (
    <Breadcrumb aria-label={t('nav.breadcrumbLabel')} className="pb-2">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/settings">{t('settings.title')}</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>{current}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
