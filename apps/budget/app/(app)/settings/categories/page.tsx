import { getTranslations } from 'next-intl/server';

import { CategoryList } from '@/components/categories/category-list';
import { PageHeader } from '@/components/shell/page-header';
import { SettingsBreadcrumb } from '@/components/shell/settings-breadcrumb';
import { parseChartColor } from '@/lib/colors';
import { listCategories } from '@/server/queries/categories';
import { requireFamily } from '@/server/session';

export async function generateMetadata() {
  const t = await getTranslations('categories');
  return { title: t('title') };
}

export default async function CategoriesPage() {
  const { familyId } = await requireFamily();
  const [t, categories] = await Promise.all([
    getTranslations('categories'),
    listCategories(familyId, { includeArchived: true }),
  ]);

  return (
    <>
      <SettingsBreadcrumb current={t('title')} />
      <PageHeader title={t('title')} />
      <CategoryList
        categories={categories.map((category) => ({
          id: category.id,
          type: category.type,
          key: category.key,
          name: category.name,
          icon: category.icon,
          color: parseChartColor(category.color),
          archived: category.archivedAt !== null,
        }))}
      />
    </>
  );
}
