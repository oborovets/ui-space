'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Alert, AlertDescription, Button } from '@org/ui';
import { FormTextField } from '@org/ui-rhf';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import type { z } from 'zod';

import { signInSchema } from '@/lib/schemas/auth';
import { signInAction, signInDemoAction } from '@/server/actions/auth';

export function SignInForm({ next, demoEmail }: Readonly<{ next?: string; demoEmail?: string }>) {
  const t = useTranslations();
  const [error, setError] = useState<string | null>(null);
  const [demoPending, setDemoPending] = useState(false);
  const schema = useMemo(() => signInSchema((key) => t(key as 'common.save')), [t]);
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<z.input<typeof schema>, unknown, z.output<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  async function onSubmit(values: z.output<typeof schema>) {
    setError(null);
    const result = await signInAction({ ...values, next });
    if (!result.ok) setError(result.error);
  }

  async function onDemo() {
    setError(null);
    setDemoPending(true);
    const result = await signInDemoAction();
    // On success the action redirects; only a failure returns here.
    if (!result.ok) {
      setError(result.error);
      setDemoPending(false);
    }
  }

  return (
    <form
      // POST so credentials never land in the URL if JS has not loaded.
      method="post"
      noValidate
      className="flex flex-col gap-4"
      onSubmit={(event) => void handleSubmit(onSubmit)(event)}
    >
      <h1 className="text-xl font-semibold">{t('auth.signIn')}</h1>
      <div role="alert">
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{t(error as 'errors.generic')}</AlertDescription>
          </Alert>
        ) : null}
      </div>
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
        autoComplete="current-password"
        label={t('auth.password')}
        required
      />
      <Button type="submit" loading={isSubmitting}>
        {t('auth.signIn')}
      </Button>
      {demoEmail ? (
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="secondary"
            loading={demoPending}
            disabled={isSubmitting}
            onClick={() => void onDemo()}
          >
            {t('auth.tryDemo')}
          </Button>
          <p className="text-sm text-muted-foreground">
            {t('auth.demoHint', { email: demoEmail })}
          </p>
        </div>
      ) : null}
      <p className="text-sm text-muted-foreground">
        {t('auth.noAccount')}{' '}
        <Link href="/sign-up" className="text-foreground underline">
          {t('auth.signUp')}
        </Link>
      </p>
    </form>
  );
}
