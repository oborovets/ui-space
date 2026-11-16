'use client';

import { cn } from '@org/ui/utils';
import { useTranslations } from 'next-intl';
import { useController } from 'react-hook-form';
import type { Control, FieldValues, Path } from 'react-hook-form';

import { CategoryIcon } from '@/components/categories/category-icon';
import { ICON_KEYS } from '@/lib/category-icon-keys';

export function IconPicker<T extends FieldValues>({
  control,
  name,
  legend,
}: Readonly<{ control: Control<T>; name: Path<T>; legend: string }>) {
  const t = useTranslations('icons');
  const { field } = useController({ control, name });
  const current: unknown = field.value;

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="grid grid-cols-6 gap-2">
        {ICON_KEYS.map((key) => (
          <label key={key} className="relative">
            <input
              type="radio"
              name={field.name}
              value={key}
              checked={current === key}
              onChange={() => {
                field.onChange(key);
              }}
              onBlur={field.onBlur}
              className="peer sr-only"
            />
            <span
              className={cn(
                'flex size-11 cursor-pointer items-center justify-center rounded-md border peer-checked:bg-primary peer-checked:text-primary-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
              )}
            >
              <CategoryIcon icon={key} className="size-5" />
            </span>
            <span className="sr-only">{t(key)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
