'use client';

import { cn } from '@org/ui/utils';
import { useTranslations } from 'next-intl';
import { useController } from 'react-hook-form';
import type { Control, FieldValues, Path } from 'react-hook-form';

import { CHART_COLORS, dotClass } from '@/lib/colors';

export function ColorPicker<T extends FieldValues>({
  control,
  name,
  legend,
}: Readonly<{ control: Control<T>; name: Path<T>; legend: string }>) {
  const t = useTranslations('colors');
  const { field } = useController({ control, name });
  const current: unknown = field.value;

  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="text-sm font-medium">{legend}</legend>
      <div className="flex gap-3">
        {CHART_COLORS.map((color) => (
          <label key={color} className="relative">
            <input
              type="radio"
              name={field.name}
              value={color}
              checked={current === color}
              onChange={() => {
                field.onChange(color);
              }}
              onBlur={field.onBlur}
              className="peer sr-only"
            />
            <span
              className={cn(
                'block size-11 cursor-pointer rounded-full ring-2 ring-transparent ring-offset-2 ring-offset-background peer-checked:ring-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring',
                dotClass[color],
              )}
            />
            <span className="sr-only">{t(color)}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
