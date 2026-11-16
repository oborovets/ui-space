import { getTranslations } from 'next-intl/server';

import { LimitList } from '@/components/limits/limit-list';
import { PageHeader } from '@/components/shell/page-header';
import { SettingsBreadcrumb } from '@/components/shell/settings-breadcrumb';
import { categoryLabel } from '@/lib/display';
import { listCategories } from '@/server/queries/categories';
import { listLimits } from '@/server/queries/limits';
import { requireFamily } from '@/server/session';

export async function generateMetadata() {
  const t = await getTranslations('limits');
  return { title: t('title') };
}

export default async function LimitsPage() {
  const { familyId } = await requireFamily();
  const [t, categories, limits] = await Promise.all([
    getTranslations(),
    listCategories(familyId, { type: 'expense', includeArchived: false }),
    listLimits(familyId),
  ]);
  const amountFor = (categoryId: string | null) =>
    limits.find((limit) => limit.categoryId === categoryId)?.amount ?? null;

  const rows = [
    { categoryId: null, label: t('limits.total'), amount: amountFor(null) },
    ...categories.map((category) => ({
      categoryId: category.id,
      label: categoryLabel(category, (key) => t(key as 'common.save')),
      amount: amountFor(category.id),
    })),
  ];

  return (
    <>
      <SettingsBreadcrumb current={t('limits.title')} />
      <PageHeader title={t('limits.title')} />
      <LimitList rows={rows} />
    </>
  );
}
