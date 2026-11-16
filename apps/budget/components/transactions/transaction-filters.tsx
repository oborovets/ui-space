'use client';

import {
  Button,
  Chip,
  Select,
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@org/ui';
import { Filter } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import { PeriodSelect } from '@/components/shared/period-select';
import { useMediaQuery } from '@/hooks/use-media-query';
import { defaultLocale, isLocale } from '@/i18n/config';
import { categoryLabel } from '@/lib/display';
import type { CategoryNameParts } from '@/lib/display';
import { formatDate, formatMonth } from '@/lib/format';
import type { PeriodParams } from '@/lib/period';

export type FilterCategory = CategoryNameParts & { id: string; type: 'income' | 'expense' };
export type FilterMember = { id: string; name: string };

type Draft = {
  type: string;
  category: string;
  member: string;
  period: PeriodParams;
};

const ALL = 'all';

function readDraft(params: URLSearchParams): Draft {
  return {
    type: params.get('type') ?? ALL,
    category: params.get('category') ?? ALL,
    member: params.get('member') ?? ALL,
    period: {
      month: params.get('month') ?? undefined,
      from: params.get('from') ?? undefined,
      to: params.get('to') ?? undefined,
    },
  };
}

function toSearch(draft: Draft): string {
  const search = new URLSearchParams();
  if (draft.type !== ALL) search.set('type', draft.type);
  if (draft.category !== ALL) search.set('category', draft.category);
  if (draft.member !== ALL) search.set('member', draft.member);
  if (draft.period.month) search.set('month', draft.period.month);
  else if (draft.period.from && draft.period.to) {
    search.set('from', draft.period.from);
    search.set('to', draft.period.to);
  }
  return search.toString();
}

function FiltersForm({
  initial,
  categories,
  members,
  today,
  onApply,
}: Readonly<{
  initial: Draft;
  categories: readonly FilterCategory[];
  members: readonly FilterMember[];
  today: string;
  onApply: (draft: Draft) => void;
}>) {
  const t = useTranslations();
  const [draft, setDraft] = useState(initial);
  const translate = (key: string) => t(key as 'common.save');
  const all = { value: ALL, label: t('transactions.filters.all') };

  const categoryOptions = categories
    .filter((category) => draft.type === ALL || category.type === draft.type)
    .map((category) => ({ value: category.id, label: categoryLabel(category, translate) }));

  return (
    <>
      <div className="grid gap-4 overflow-y-auto px-4">
        <Select
          label={t('transactions.type')}
          value={draft.type}
          options={[
            all,
            { value: 'expense', label: t('transactions.expense') },
            { value: 'income', label: t('transactions.income') },
          ]}
          onValueChange={(type) => {
            setDraft((prev) => ({ ...prev, type, category: ALL }));
          }}
        />
        <Select
          label={t('transactions.category')}
          value={draft.category}
          options={[all, ...categoryOptions]}
          onValueChange={(category) => {
            setDraft((prev) => ({ ...prev, category }));
          }}
        />
        <Select
          label={t('transactions.member')}
          value={draft.member}
          options={[all, ...members.map((member) => ({ value: member.id, label: member.name }))]}
          onValueChange={(member) => {
            setDraft((prev) => ({ ...prev, member }));
          }}
        />
        <PeriodSelect
          allowAll
          today={today}
          value={draft.period}
          onChange={(period) => {
            setDraft((prev) => ({ ...prev, period }));
          }}
        />
      </div>
      <SheetFooter>
        <Button
          onClick={() => {
            onApply(draft);
          }}
        >
          {t('transactions.filters.apply')}
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            onApply({ type: ALL, category: ALL, member: ALL, period: {} });
          }}
        >
          {t('transactions.filters.reset')}
        </Button>
        <SheetClose asChild>
          <Button variant="ghost">{t('common.cancel')}</Button>
        </SheetClose>
      </SheetFooter>
    </>
  );
}

export function TransactionFilters({
  categories,
  members,
  today,
}: Readonly<{
  categories: readonly FilterCategory[];
  members: readonly FilterMember[];
  today: string;
}>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const router = useRouter();
  const searchParams = useSearchParams();
  const desktop = useMediaQuery('(min-width: 768px)');
  const [open, setOpen] = useState(false);
  const current = readDraft(new URLSearchParams(searchParams.toString()));
  const translate = (key: string) => t(key as 'common.save');

  function apply(draft: Draft) {
    const query = toSearch(draft);
    router.replace(query ? `/transactions?${query}` : '/transactions');
    setOpen(false);
  }

  const chips: { key: string; label: string; remove: Draft }[] = [];
  if (current.type !== ALL) {
    chips.push({
      key: 'type',
      label: t(current.type === 'income' ? 'transactions.income' : 'transactions.expense'),
      remove: { ...current, type: ALL, category: ALL },
    });
  }
  const category = categories.find((item) => item.id === current.category);
  if (category) {
    chips.push({
      key: 'category',
      label: categoryLabel(category, translate),
      remove: { ...current, category: ALL },
    });
  }
  const member = members.find((item) => item.id === current.member);
  if (member)
    chips.push({ key: 'member', label: member.name, remove: { ...current, member: ALL } });
  const { month, from, to } = current.period;
  if (month) {
    chips.push({
      key: 'period',
      label: formatMonth(month, locale),
      remove: { ...current, period: {} },
    });
  } else if (from && to) {
    chips.push({
      key: 'period',
      label: `${formatDate(from, locale, 'short')} – ${formatDate(to, locale, 'short')}`,
      remove: { ...current, period: {} },
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <div>
        <Button
          variant="outline"
          startIcon={<Filter />}
          onClick={() => {
            setOpen(true);
          }}
        >
          {t('transactions.filters.title')}
          {chips.length > 0 ? ` (${String(chips.length)})` : ''}
        </Button>
      </div>
      {chips.length > 0 ? (
        <ul aria-label={t('transactions.filters.active')} className="flex flex-wrap gap-2">
          {chips.map((chip) => (
            <li key={chip.key}>
              <Chip
                label={chip.label}
                deleteLabel={`${t('common.delete')}: ${chip.label}`}
                onDelete={() => {
                  apply(chip.remove);
                }}
              />
            </li>
          ))}
        </ul>
      ) : null}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side={desktop ? 'right' : 'bottom'}
          closeLabel={t('ui.closeLabel')}
          aria-describedby={undefined}
          className={desktop ? undefined : 'max-h-[90dvh]'}
        >
          <SheetHeader>
            <SheetTitle>{t('transactions.filters.title')}</SheetTitle>
          </SheetHeader>
          <FiltersForm
            initial={current}
            categories={categories}
            members={members}
            today={today}
            onApply={apply}
          />
        </SheetContent>
      </Sheet>
    </div>
  );
}
