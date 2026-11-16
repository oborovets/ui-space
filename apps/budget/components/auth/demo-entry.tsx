'use client';

import { Alert, AlertDescription, Button } from '@org/ui';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { signInDemoAction } from '@/server/actions/auth';

/** "Try the demo" button with the demo email hint; shown on sign-in and sign-up. */
export function DemoEntry({
  email,
  lead = false,
  disabled = false,
}: Readonly<{ email: string; lead?: boolean; disabled?: boolean }>) {
  const t = useTranslations();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onDemo() {
    setError(null);
    setPending(true);
    const result = await signInDemoAction();
    // On success the action redirects; only a failure returns here.
    if (!result.ok) {
      setError(result.error);
      setPending(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      {lead ? <p className="text-sm text-muted-foreground">{t('auth.demoLead')}</p> : null}
      <div role="alert">
        {error ? (
          <Alert variant="destructive">
            <AlertDescription>{t(error as 'errors.generic')}</AlertDescription>
          </Alert>
        ) : null}
      </div>
      <Button
        type="button"
        variant="secondary"
        loading={pending}
        disabled={disabled}
        onClick={() => void onDemo()}
      >
        {t('auth.tryDemo')}
      </Button>
      <p className="text-sm text-muted-foreground">{t('auth.demoHint', { email })}</p>
    </div>
  );
}
