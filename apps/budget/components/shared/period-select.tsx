'use client';

import { DatePicker, dateLocaleEnUS, dateLocaleUk, Select } from '@org/ui';
import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';

import { defaultLocale, isLocale } from '@/i18n/config';
import { addMonths, monthOf } from '@/lib/dates';
import { formatMonth } from '@/lib/format';
import type { PeriodParams } from '@/lib/period';

const ALL = 'all';
const CUSTOM = 'custom';

export function PeriodSelect({
  value,
  onChange,
  today,
  allowAll = false,
}: Readonly<{
  value: PeriodParams;
  onChange: (value: PeriodParams) => void;
  today: string;
  allowAll?: boolean;
}>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const [custom, setCustom] = useState(Boolean(value.from ?? value.to));

  const current = monthOf(today);
  const months = Array.from({ length: 10 }, (_, index) => addMonths(current, -2 - index));
  const selected = custom ? CUSTOM : (value.month ?? (allowAll ? ALL : current));

  const options = [
    ...(allowAll ? [{ value: ALL, label: t('transactions.filters.all') }] : []),
    { value: current, label: t('period.thisMonth') },
    { value: addMonths(current, -1), label: t('period.lastMonth') },
    ...months.map((month) => ({ value: month, label: formatMonth(month, locale) })),
    { value: CUSTOM, label: t('period.custom') },
  ];
  const datePickerLocale = locale === 'uk' ? dateLocaleUk : dateLocaleEnUS;

  return (
    <div className="flex flex-col gap-3">
      <Select
        label={t('period.label')}
        value={selected}
        options={options}
        onValueChange={(next) => {
          if (next === CUSTOM) {
            setCustom(true);
            onChange({ from: value.from, to: value.to });
          } else {
            setCustom(false);
            onChange(next === ALL ? {} : { month: next });
          }
        }}
      />
      {custom ? (
        <div className="grid grid-cols-2 gap-3">
          <DatePicker
            label={t('period.from')}
            placeholder={t('common.select')}
            locale={datePickerLocale}
            value={value.from ?? ''}
            max={value.to}
            onValueChange={(from) => {
              onChange({ from: from || undefined, to: value.to });
            }}
          />
          <DatePicker
            label={t('period.to')}
            placeholder={t('common.select')}
            locale={datePickerLocale}
            value={value.to ?? ''}
            min={value.from}
            onValueChange={(to) => {
              onChange({ from: value.from, to: to || undefined });
            }}
          />
        </div>
      ) : null}
    </div>
  );
}
