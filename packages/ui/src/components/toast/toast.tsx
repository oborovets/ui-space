// Based on shadcn/ui new-york-v4 sonner, synced 2026-11-15
// Local edits: `next-themes` replaced by `useDocumentTheme` (`.dark` on <html>), token-based
// description colour, `Spinner` as loading icon. No `data-slot`: sonner owns the DOM.
import { CircleCheckIcon, InfoIcon, OctagonXIcon, TriangleAlertIcon } from 'lucide-react';
import type * as React from 'react';
import { Toaster as Sonner, toast } from 'sonner';

import { cn } from '../../lib/cn';
import { Spinner } from '../spinner';

import { useDocumentTheme } from './use-document-theme';

export type ToasterProps = React.ComponentProps<typeof Sonner>;

/** Render once near the app root. Theme follows `.dark` on <html> unless `theme` is passed. */
function Toaster({ theme, icons, style, toastOptions, ...props }: ToasterProps) {
  const documentTheme = useDocumentTheme();

  return (
    <Sonner
      theme={theme ?? documentTheme}
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4 text-destructive" />,
        loading: <Spinner aria-hidden />,
        ...icons,
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
          ...style,
        } as React.CSSProperties
      }
      toastOptions={{
        ...toastOptions,
        classNames: {
          ...toastOptions?.classNames,
          description: cn('text-muted-foreground!', toastOptions?.classNames?.description),
        },
      }}
      {...props}
    />
  );
}

export { Toaster, toast };
