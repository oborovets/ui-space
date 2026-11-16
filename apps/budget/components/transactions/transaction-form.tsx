'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  AlertDescription,
  Button,
  dateLocaleEnUS,
  dateLocaleUk,
  EmptyState,
  SheetClose,
  SheetFooter,
  toast,
} from '@org/ui';
import {
  FormAmountField,
  FormDatePicker,
  FormRadioGroup,
  FormSelect,
  FormTextarea,
} from '@org/ui-rhf';
import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import type { z } from 'zod';

import { defaultLocale, intlLocale, isLocale } from '@/i18n/config';
import { todayIso } from '@/lib/dates';
import { categoryLabel } from '@/lib/display';
import type { LimitCrossing } from '@/lib/limits';
import { transactionSchema } from '@/lib/schemas/transaction';
import { createTransactionAction, updateTransactionAction } from '@/server/actions/transactions';
import type { TransactionRow } from '@/server/queries/transactions';

export type FormMember = { id: string; name: string; color: string };
export type FormCategory = {
  id: string;
  type: 'income' | 'expense';
  key: string | null;
  name: string | null;
  icon: string | null;
  color: string;
};
export type FormOptions = { members: readonly FormMember[]; categories: readonly FormCategory[] };

export type TransactionFormTarget =
  { mode: 'create'; type: 'income' | 'expense' } | { mode: 'edit'; row: TransactionRow };

const LAST_MEMBER_KEY = 'budget:lastMember';

function readLastMember(options: FormOptions): string {
  const stored = window.localStorage.getItem(LAST_MEMBER_KEY);
  const known = options.members.find((member) => member.id === stored);
  return known?.id ?? options.members[0]?.id ?? '';
}

function maxDate(): string {
  const date = new Date();
  date.setFullYear(date.getFullYear() + 1);
  return date.toISOString().slice(0, 10);
}

export function TransactionForm({
  target,
  options,
  onDone,
}: Readonly<{ target: TransactionFormTarget; options: FormOptions; onDone: () => void }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const translate = (key: string) => t(key as 'common.save');
  const [error, setError] = useState<string | null>(null);
  const schema = useMemo(() => transactionSchema((key) => t(key as 'common.save')), [t]);
  const editing = target.mode === 'edit' ? target.row : null;

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: editing
      ? {
          type: editing.type,
          amount: editing.amount,
          occurredOn: editing.occurredOn,
          categoryId: editing.categoryId,
          memberId: editing.memberId,
          note: editing.note ?? '',
        }
      : {
          type: target.mode === 'create' ? target.type : 'expense',
          amount: null,
          occurredOn: todayIso(),
          categoryId: '',
          memberId: readLastMember(options),
          note: '',
        },
  });
  const type = useWatch({ control, name: 'type' });

  const categoryOptions = options.categories
    .filter((category) => category.type === type)
    .map((category) => ({ value: category.id, label: categoryLabel(category, translate) }));
  if (editing?.type === type && !categoryOptions.some((o) => o.value === editing.categoryId)) {
    categoryOptions.push({
      value: editing.categoryId,
      label: categoryLabel(editing.category, translate),
    });
  }
  const memberOptions = options.members.map((member) => ({ value: member.id, label: member.name }));
  if (editing && !memberOptions.some((o) => o.value === editing.memberId)) {
    memberOptions.push({ value: editing.memberId, label: editing.member.name });
  }

  function crossingToast(crossing: LimitCrossing) {
    const name =
      crossing.scope === 'total'
        ? t('limits.total')
        : categoryLabel(
            options.categories.find((category) => category.id === crossing.categoryId) ?? {
              key: null,
              name: '',
            },
            translate,
          );
    const values = { name, percent: crossing.percent };
    toast(
      crossing.level === 'exceeded'
        ? t('limits.toast.exceeded', values)
        : t('limits.toast.warning', values),
    );
  }

  async function onSubmit(values: z.output<typeof schema>) {
    setError(null);
    const result = editing
      ? await updateTransactionAction({ ...values, id: editing.id })
      : await createTransactionAction(values);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    window.localStorage.setItem(LAST_MEMBER_KEY, values.memberId);
    toast(t('transactions.saved'));
    result.data.crossings.forEach(crossingToast);
    onDone();
  }

  if (options.members.length === 0 || (categoryOptions.length === 0 && !editing)) {
    const missingMembers = options.members.length === 0;
    return (
      <div className="px-4 pb-4">
        <EmptyState size="sm" title={missingMembers ? t('members.empty') : t('categories.empty')}>
          <Button asChild onClick={onDone}>
            <Link href={missingMembers ? '/settings/members' : '/settings/categories'}>
              {missingMembers ? t('members.title') : t('categories.title')}
            </Link>
          </Button>
        </EmptyState>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="flex min-h-0 flex-1 flex-col"
      onSubmit={(event: SyntheticEvent<HTMLFormElement>) => void handleSubmit(onSubmit)(event)}
    >
      <div className="grid gap-4 overflow-y-auto px-4">
        <div role="alert">
          {error ? (
            <Alert variant="destructive">
              <AlertDescription>{t(error as 'errors.generic')}</AlertDescription>
            </Alert>
          ) : null}
        </div>
        <FormRadioGroup
          control={control}
          name="type"
          label={t('transactions.type')}
          orientation="horizontal"
          options={[
            { value: 'expense', label: t('transactions.expense') },
            { value: 'income', label: t('transactions.income') },
          ]}
          onValueChange={() => {
            setValue('categoryId', '');
          }}
        />
        <FormAmountField
          control={control}
          name="amount"
          label={t('transactions.amount')}
          currency="UAH"
          locale={intlLocale[locale]}
          // eslint-disable-next-line jsx-a11y/no-autofocus -- the sheet opens to enter an amount
          autoFocus={!editing}
          required
        />
        <FormDatePicker
          control={control}
          name="occurredOn"
          label={t('transactions.date')}
          placeholder={t('common.select')}
          locale={locale === 'uk' ? dateLocaleUk : dateLocaleEnUS}
          max={maxDate()}
          required
        />
        <FormSelect
          control={control}
          name="categoryId"
          label={t('transactions.category')}
          placeholder={t('common.select')}
          options={categoryOptions}
          required
        />
        <FormSelect
          control={control}
          name="memberId"
          label={t('transactions.member')}
          placeholder={t('common.select')}
          options={memberOptions}
          required
        />
        <FormTextarea
          control={control}
          name="note"
          label={`${t('transactions.note')} (${t('common.optional')})`}
          maxLength={200}
          showCount
        />
      </div>
      <SheetFooter>
        <Button type="submit" loading={isSubmitting}>
          {t('common.save')}
        </Button>
        <SheetClose asChild>
          <Button type="button" variant="outline">
            {t('common.cancel')}
          </Button>
        </SheetClose>
      </SheetFooter>
    </form>
  );
}
