import { useRef, useState } from 'react';
import type * as React from 'react';
import { flushSync } from 'react-dom';

import { useControllableState } from '../../lib/use-controllable-state';
import {
  AlertDialog as AlertDialogPrimitive,
  AlertDialogCancel as AlertDialogCancelPrimitive,
  AlertDialogContent as AlertDialogContentPrimitive,
  AlertDialogDescription as AlertDialogDescriptionPrimitive,
  AlertDialogFooter as AlertDialogFooterPrimitive,
  AlertDialogHeader as AlertDialogHeaderPrimitive,
  AlertDialogTitle as AlertDialogTitlePrimitive,
  AlertDialogTrigger as AlertDialogTriggerPrimitive,
} from '../../primitives/alert-dialog';
import { Button } from '../button';

export type ConfirmDialogProps = Omit<
  React.ComponentProps<typeof AlertDialogContentPrimitive>,
  'title' | 'children'
> & {
  open?: boolean;
  /** Default false. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the dialog (rendered via AlertDialogTrigger asChild). */
  trigger?: React.ReactElement;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Extra content between header and footer, e.g. an error message with role="alert". */
  children?: React.ReactNode;
  /** Default 'Confirm'. */
  confirmLabel?: React.ReactNode;
  /** Default 'Cancel'. */
  cancelLabel?: React.ReactNode;
  /** Default 'default'. */
  variant?: 'default' | 'destructive';
  /**
   * Sync: closes the dialog. Promise: Confirm shows a loading state; on resolve the dialog
   * closes; on reject it stays open and focus returns to Confirm. Errors are caught and not
   * rethrown: surface them yourself (e.g. via `children`).
   */
  // eslint-disable-next-line @typescript-eslint/no-invalid-void-type -- sync callbacks returning void must stay assignable
  onConfirm: () => void | Promise<unknown>;
  onCancel?: () => void;
};

/**
 * Alert dialog (`role="alertdialog"`) with Cancel and Confirm buttons; Cancel is focused first.
 * Unknown props (`ref`, `className`, `onCloseAutoFocus`, `size`, ...) go to the content element.
 */
function ConfirmDialog({
  open,
  defaultOpen,
  onOpenChange,
  trigger,
  title,
  description,
  children,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'default',
  onConfirm,
  onCancel,
  onEscapeKeyDown,
  ...props
}: ConfirmDialogProps) {
  const [isOpen, setOpen] = useControllableState({
    value: open,
    defaultValue: defaultOpen ?? false,
    onChange: onOpenChange,
  });
  const [pending, setPending] = useState(false);
  const confirmRef = useRef<HTMLButtonElement>(null);

  function handleOpenChange(next: boolean) {
    if (pending && !next) {
      return;
    }
    setOpen(next);
  }

  async function handleConfirm() {
    let result: unknown;
    try {
      result = onConfirm();
    } catch {
      return;
    }
    if (!(result instanceof Promise)) {
      setOpen(false);
      return;
    }
    setPending(true);
    try {
      await result;
    } catch {
      flushSync(() => {
        setPending(false);
      });
      confirmRef.current?.focus();
      return;
    }
    setPending(false);
    setOpen(false);
  }

  return (
    <AlertDialogPrimitive open={isOpen} onOpenChange={handleOpenChange}>
      {trigger ? (
        <AlertDialogTriggerPrimitive asChild>{trigger}</AlertDialogTriggerPrimitive>
      ) : null}
      <AlertDialogContentPrimitive
        {...(description === undefined ? { 'aria-describedby': undefined } : {})}
        {...props}
        data-slot="confirm-dialog"
        onEscapeKeyDown={(event) => {
          onEscapeKeyDown?.(event);
          if (pending) {
            event.preventDefault();
          }
        }}
      >
        <AlertDialogHeaderPrimitive>
          <AlertDialogTitlePrimitive>{title}</AlertDialogTitlePrimitive>
          {description === undefined ? null : (
            <AlertDialogDescriptionPrimitive>{description}</AlertDialogDescriptionPrimitive>
          )}
        </AlertDialogHeaderPrimitive>
        {children}
        <AlertDialogFooterPrimitive>
          <AlertDialogCancelPrimitive asChild>
            <Button
              variant="outline"
              data-slot="confirm-dialog-cancel"
              disabled={pending}
              onClick={onCancel}
            >
              {cancelLabel}
            </Button>
          </AlertDialogCancelPrimitive>
          <Button
            ref={confirmRef}
            variant={variant}
            loading={pending}
            data-slot="confirm-dialog-confirm"
            onClick={() => {
              void handleConfirm();
            }}
          >
            {confirmLabel}
          </Button>
        </AlertDialogFooterPrimitive>
      </AlertDialogContentPrimitive>
    </AlertDialogPrimitive>
  );
}

export { ConfirmDialog };
