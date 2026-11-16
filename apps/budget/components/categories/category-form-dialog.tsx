'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@org/ui';
import { FormTextField } from '@org/ui-rhf';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

import { IconPicker } from '@/components/categories/icon-picker';
import { ColorPicker } from '@/components/shared/color-picker';
import type { ChartColor } from '@/lib/colors';
import { categoryLabel } from '@/lib/display';
import { categorySchema } from '@/lib/schemas/category';
import { createCategoryAction, updateCategoryAction } from '@/server/actions/categories';

export type CategoryFormTarget =
  | { mode: 'create'; type: 'income' | 'expense' }
  | {
      mode: 'edit';
      id: string;
      type: 'income' | 'expense';
      key: string | null;
      name: string | null;
      icon: string | null;
      color: ChartColor;
    };

function CategoryForm({
  target,
  onDone,
}: Readonly<{ target: CategoryFormTarget; onDone: () => void }>) {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const schema = useMemo(() => categorySchema((key) => t(key as 'common.save')), [t]);
  const editing = target.mode === 'edit' ? target : null;
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: editing
      ? {
          type: editing.type,
          name: categoryLabel(editing, (key) => t(key as 'common.save')),
          icon: schema.shape.icon.safeParse(editing.icon).data ?? 'tag',
          color: editing.color,
        }
      : { type: target.type, name: '', icon: 'tag', color: 'chart-1' },
  });

  async function onSubmit(values: z.output<typeof schema>) {
    setError(null);
    const result = editing
      ? await updateCategoryAction({ ...values, id: editing.id })
      : await createCategoryAction(values);
    if (result.ok) onDone();
    else setError(result.error);
  }

  return (
    <form
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(event: SyntheticEvent<HTMLFormElement>) => void handleSubmit(onSubmit)(event)}
    >
      <div role="alert">
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{t(error as 'errors.generic')}</AlertDescription>
          </Alert>
        ) : null}
      </div>
      <FormTextField
        control={control}
        name="name"
        label={t('categories.name')}
        autoComplete="off"
        maxLength={40}
        required
      />
      <IconPicker control={control} name="icon" legend={t('categories.icon')} />
      <ColorPicker control={control} name="color" legend={t('categories.color')} />
      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            {t('common.cancel')}
          </Button>
        </DialogClose>
        <Button type="submit" loading={isSubmitting}>
          {t('common.save')}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function CategoryFormDialog({
  target,
  onOpenChange,
  onCloseAutoFocus,
}: Readonly<{
  target: CategoryFormTarget | null;
  onOpenChange: (open: boolean) => void;
  onCloseAutoFocus?: (event: Event) => void;
}>) {
  const t = useTranslations();

  return (
    <Dialog open={target !== null} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t('ui.closeLabel')}
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <DialogHeader>
          <DialogTitle>
            {target?.mode === 'edit' ? t('categories.edit') : t('categories.add')}
          </DialogTitle>
        </DialogHeader>
        {target ? (
          <CategoryForm
            target={target}
            onDone={() => {
              onOpenChange(false);
            }}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
