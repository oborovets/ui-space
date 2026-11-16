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

import { ColorPicker } from '@/components/shared/color-picker';
import type { ChartColor } from '@/lib/colors';
import { memberSchema } from '@/lib/schemas/member';
import { createMemberAction, updateMemberAction } from '@/server/actions/members';

export type MemberFormTarget = { id: string; name: string; color: ChartColor } | null;

function MemberForm({
  member,
  onDone,
}: Readonly<{ member: MemberFormTarget; onDone: () => void }>) {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const schema = useMemo(() => memberSchema((key) => t(key as 'common.save')), [t]);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: member?.name ?? '', color: member?.color ?? 'chart-1' },
  });

  async function onSubmit(values: z.output<typeof schema>) {
    setError(null);
    const result = member
      ? await updateMemberAction({ ...values, id: member.id })
      : await createMemberAction(values);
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
        label={t('members.name')}
        autoComplete="off"
        maxLength={40}
        required
      />
      <ColorPicker control={control} name="color" legend={t('members.color')} />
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

export function MemberFormDialog({
  open,
  onOpenChange,
  member,
  onCloseAutoFocus,
}: Readonly<{
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: MemberFormTarget;
  onCloseAutoFocus?: (event: Event) => void;
}>) {
  const t = useTranslations();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        closeLabel={t('ui.closeLabel')}
        aria-describedby={undefined}
        onCloseAutoFocus={onCloseAutoFocus}
      >
        <DialogHeader>
          <DialogTitle>{member ? t('members.edit') : t('members.add')}</DialogTitle>
        </DialogHeader>
        <MemberForm
          member={member}
          onDone={() => {
            onOpenChange(false);
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
