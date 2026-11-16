'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Alert,
  AlertDescription,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@org/ui';
import { FormAmountField } from '@org/ui-rhf';
import { useLocale, useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import type { SyntheticEvent } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

import { defaultLocale, intlLocale, isLocale } from '@/i18n/config';
import { limitSchema } from '@/lib/schemas/limit';
import { upsertLimitAction } from '@/server/actions/limits';

export type LimitFormTarget = {
  categoryId: string | null;
  label: string;
  amount: number | null;
};

function LimitForm({ target, onDone }: Readonly<{ target: LimitFormTarget; onDone: () => void }>) {
  const t = useTranslations();
  const rawLocale = useLocale();
  const locale = isLocale(rawLocale) ? rawLocale : defaultLocale;
  const [error, setError] = useState<string | null>(null);
  const schema = useMemo(() => limitSchema((key) => t(key as 'common.save')), [t]);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { categoryId: target.categoryId, amount: target.amount },
  });

  async function onSubmit(values: z.output<typeof schema>) {
    setError(null);
    const result = await upsertLimitAction(values);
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
      <FormAmountField
        control={control}
        name="amount"
        label={t('transactions.amount')}
        currency="UAH"
        locale={intlLocale[locale]}
        required
      />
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

export function LimitFormDialog({
  target,
  onOpenChange,
  onCloseAutoFocus,
}: Readonly<{
  target: LimitFormTarget | null;
  onOpenChange: (open: boolean) => void;
  onCloseAutoFocus?: (event: Event) => void;
}>) {
  const t = useTranslations();

  return (
    <Dialog open={target !== null} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t('ui.closeLabel')} onCloseAutoFocus={onCloseAutoFocus}>
        <DialogHeader>
          <DialogTitle>{t('limits.setLimit')}</DialogTitle>
          <DialogDescription>{target?.label}</DialogDescription>
        </DialogHeader>
        {target ? (
          <LimitForm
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
