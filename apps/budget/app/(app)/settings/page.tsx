import { getTranslations } from 'next-intl/server';

import { PageHeader } from '@/components/shell/page-header';

export async function generateMetadata() {
  const t = await getTranslations('nav');
  return { title: t('settings') };
}

export default async function SettingsPage() {
  const t = await getTranslations('nav');

  return <PageHeader title={t('settings')} />;
}
