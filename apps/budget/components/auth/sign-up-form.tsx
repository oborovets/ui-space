'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, AlertDescription, Button } from '@org/ui';
import { FormTextField } from '@org/ui-rhf';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

import { signUpSchema } from '@/lib/schemas/auth';
import { signUpAction } from '@/server/actions/auth';

export function SignUpForm() {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const schema = useMemo(() => signUpSchema((key) => t(key as 'common.save')), [t]);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '' },
  });

  async function onSubmit(values: z.output<typeof schema>) {
    setError(null);
    const result = await signUpAction(values);
    if (!result.ok) setError(result.error);
  }

  return (
    <form
      // POST so credentials never land in the URL if JS has not loaded.
      method="post"
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
    >
      <h1 className="text-xl font-semibold">{t('auth.signUp')}</h1>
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
        autoComplete="name"
        label={t('auth.name')}
        required
      />
      <FormTextField
        control={control}
        name="email"
        type="email"
        autoComplete="email"
        label={t('auth.email')}
        required
      />
      <FormTextField
        control={control}
        name="password"
        type="password"
        autoComplete="new-password"
        label={t('auth.password')}
        required
      />
      <p className="text-sm text-muted-foreground">{t('auth.noEmailVerificationNote')}</p>
      <Button type="submit" loading={isSubmitting}>
        {t('auth.signUp')}
      </Button>
      <p className="text-sm text-muted-foreground">
        {t('auth.haveAccount')}{' '}
        <Link href="/sign-in" className="text-foreground underline">
          {t('auth.signIn')}
        </Link>
      </p>
    </form>
  );
}
