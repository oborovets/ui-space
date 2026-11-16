'use client';

import { Badge, Button, Tabs, TabsContent, TabsList, TabsTrigger, toast } from '@org/ui';
import { cn } from '@org/ui/utils';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';

import { CategoryFormDialog } from '@/components/categories/category-form-dialog';
import type { CategoryFormTarget } from '@/components/categories/category-form-dialog';
import { CategoryIcon } from '@/components/categories/category-icon';
import { RowMenu } from '@/components/shared/row-menu';
import { dotClass } from '@/lib/colors';
import type { ChartColor } from '@/lib/colors';
import { categoryLabel } from '@/lib/display';
import { setCategoryArchivedAction } from '@/server/actions/categories';

export type CategoryItem = {
  id: string;
  type: 'income' | 'expense';
  key: string | null;
  name: string | null;
  icon: string | null;
  color: ChartColor;
  archived: boolean;
};

export function CategoryList({ categories }: Readonly<{ categories: readonly CategoryItem[] }>) {
  const t = useTranslations();
  const [tab, setTab] = useState<'expense' | 'income'>('expense');
  const [target, setTarget] = useState<CategoryFormTarget | null>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const lastTrigger = useRef<string | null>(null);
  const label = (category: CategoryItem) =>
    categoryLabel(category, (key) => t(key as 'common.save'));

  function restoreFocus(event: Event) {
    const el = lastTrigger.current ? triggers.current.get(lastTrigger.current) : undefined;
    if (el) {
      event.preventDefault();
      el.focus();
    }
  }

  async function setArchived(category: CategoryItem, archived: boolean) {
    const result = await setCategoryArchivedAction({ id: category.id, archived });
    if (!result.ok) toast(t(result.error as 'errors.generic'));
  }

  function renderList(type: 'expense' | 'income') {
    const items = categories.filter((category) => category.type === type);
    return (
      <ul className="divide-y rounded-lg border">
        {items.map((category) => (
          <li key={category.id} className="flex items-center gap-3 px-4 py-2">
            <span
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-full text-white',
                dotClass[category.color],
              )}
            >
              <CategoryIcon icon={category.icon} className="size-5" />
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{label(category)}</span>
            {category.archived ? (
              <Badge variant="secondary">{t('categories.archived')}</Badge>
            ) : null}
            <RowMenu
              label={`${t('common.edit')}: ${label(category)}`}
              triggerRef={(el) => {
                if (el) triggers.current.set(category.id, el);
                else triggers.current.delete(category.id);
              }}
              items={[
                {
                  key: 'edit',
                  label: t('common.edit'),
                  onSelect: () => {
                    lastTrigger.current = category.id;
                    setTarget({ mode: 'edit', ...category });
                  },
                },
                category.archived
                  ? {
                      key: 'restore',
                      label: t('common.restore'),
                      onSelect: () => {
                        void setArchived(category, false);
                      },
                    }
                  : {
                      key: 'archive',
                      label: t('common.archive'),
                      onSelect: () => {
                        void setArchived(category, true);
                      },
                    },
              ]}
            />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Button
          startIcon={<Plus />}
          onClick={() => {
            lastTrigger.current = null;
            setTarget({ mode: 'create', type: tab });
          }}
        >
          {t('categories.add')}
        </Button>
      </div>
      <Tabs
        value={tab}
        onValueChange={(value) => {
          setTab(value === 'income' ? 'income' : 'expense');
        }}
      >
        <TabsList aria-label={t('categories.title')}>
          <TabsTrigger value="expense">{t('categories.expenseTab')}</TabsTrigger>
          <TabsTrigger value="income">{t('categories.incomeTab')}</TabsTrigger>
        </TabsList>
        <TabsContent value="expense">{renderList('expense')}</TabsContent>
        <TabsContent value="income">{renderList('income')}</TabsContent>
      </Tabs>
      <CategoryFormDialog
        target={target}
        onOpenChange={(open) => {
          if (!open) setTarget(null);
        }}
        onCloseAutoFocus={restoreFocus}
      />
    </div>
  );
}
