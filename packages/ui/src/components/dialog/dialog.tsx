import { XIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  Dialog as DialogPrimitive,
  DialogClose as DialogClosePrimitive,
  DialogContent as DialogContentPrimitive,
  DialogDescription as DialogDescriptionPrimitive,
  DialogFooter as DialogFooterPrimitive,
  DialogHeader as DialogHeaderPrimitive,
  DialogTitle as DialogTitlePrimitive,
  DialogTrigger as DialogTriggerPrimitive,
} from '../../primitives/dialog';
import { Button } from '../button';

export type DialogProps = React.ComponentProps<typeof DialogPrimitive>;
export type DialogTriggerProps = React.ComponentProps<typeof DialogTriggerPrimitive>;
export type DialogContentProps = React.ComponentProps<typeof DialogContentPrimitive> & {
  /** Render the built-in close button (top right). Default true. */
  showCloseButton?: boolean;
  /** Accessible name of the built-in close button. Default 'Close'. */
  closeLabel?: string;
};
export type DialogHeaderProps = React.ComponentProps<typeof DialogHeaderPrimitive>;
export type DialogFooterProps = React.ComponentProps<typeof DialogFooterPrimitive>;
export type DialogTitleProps = React.ComponentProps<typeof DialogTitlePrimitive>;
export type DialogDescriptionProps = React.ComponentProps<typeof DialogDescriptionPrimitive>;
export type DialogCloseProps = React.ComponentProps<typeof DialogClosePrimitive>;

function Dialog(props: DialogProps) {
  return <DialogPrimitive {...props} />;
}

function DialogTrigger(props: DialogTriggerProps) {
  return <DialogTriggerPrimitive {...props} />;
}

/**
 * A `DialogTitle` is always required (give it `className="sr-only"` to hide it visually).
 * Without a `DialogDescription`, pass `aria-describedby={undefined}`.
 * `className` and `ref` target the portalled content element; long content scrolls.
 */
function DialogContent({
  className,
  children,
  showCloseButton = true,
  closeLabel = 'Close',
  ...props
}: DialogContentProps) {
  return (
    <DialogContentPrimitive
      showCloseButton={false}
      data-close-button={showCloseButton || undefined}
      className={cn('max-h-[calc(100dvh-2rem)] overflow-y-auto', className)}
      {...props}
    >
      {children}
      {showCloseButton ? (
        <DialogClosePrimitive asChild>
          <Button
            data-slot="dialog-close-button"
            variant="ghost"
            size="icon-sm"
            aria-label={closeLabel}
            className="absolute top-3 right-3"
          >
            <XIcon />
          </Button>
        </DialogClosePrimitive>
      ) : null}
    </DialogContentPrimitive>
  );
}

function DialogHeader({ className, ...props }: DialogHeaderProps) {
  return (
    <DialogHeaderPrimitive
      className={cn('in-data-[close-button=true]:pr-8', className)}
      {...props}
    />
  );
}

function DialogFooter(props: DialogFooterProps) {
  return <DialogFooterPrimitive {...props} />;
}

function DialogTitle(props: DialogTitleProps) {
  return <DialogTitlePrimitive {...props} />;
}

function DialogDescription(props: DialogDescriptionProps) {
  return <DialogDescriptionPrimitive {...props} />;
}

function DialogClose(props: DialogCloseProps) {
  return <DialogClosePrimitive {...props} />;
}

export {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
};
