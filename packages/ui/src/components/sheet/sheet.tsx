import { XIcon } from 'lucide-react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  Sheet as SheetPrimitive,
  SheetClose as SheetClosePrimitive,
  SheetContent as SheetContentPrimitive,
  SheetDescription as SheetDescriptionPrimitive,
  SheetFooter as SheetFooterPrimitive,
  SheetHeader as SheetHeaderPrimitive,
  SheetTitle as SheetTitlePrimitive,
  SheetTrigger as SheetTriggerPrimitive,
} from '../../primitives/sheet';
import { Button } from '../button';

export type SheetProps = React.ComponentProps<typeof SheetPrimitive>;
export type SheetTriggerProps = React.ComponentProps<typeof SheetTriggerPrimitive>;
export type SheetContentProps = React.ComponentProps<typeof SheetContentPrimitive> & {
  /** Edge the sheet slides in from. Default 'right'. */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Render the built-in close button (top right). Default true. */
  showCloseButton?: boolean;
  /** Accessible name of the built-in close button. Default 'Close'. */
  closeLabel?: string;
};
export type SheetHeaderProps = React.ComponentProps<typeof SheetHeaderPrimitive>;
export type SheetFooterProps = React.ComponentProps<typeof SheetFooterPrimitive>;
export type SheetTitleProps = React.ComponentProps<typeof SheetTitlePrimitive>;
export type SheetDescriptionProps = React.ComponentProps<typeof SheetDescriptionPrimitive>;
export type SheetCloseProps = React.ComponentProps<typeof SheetClosePrimitive>;

function Sheet(props: SheetProps) {
  return <SheetPrimitive {...props} />;
}

function SheetTrigger(props: SheetTriggerProps) {
  return <SheetTriggerPrimitive {...props} />;
}

/**
 * A `SheetTitle` is always required (give it `className="sr-only"` to hide it visually).
 * Without a `SheetDescription`, pass `aria-describedby={undefined}`.
 * `className` and `ref` target the portalled content element; tall content scrolls.
 */
function SheetContent({
  className,
  children,
  side = 'right',
  showCloseButton = true,
  closeLabel = 'Close',
  ...props
}: SheetContentProps) {
  return (
    <SheetContentPrimitive
      side={side}
      showCloseButton={false}
      data-close-button={showCloseButton || undefined}
      className={cn(
        'overflow-y-auto',
        (side === 'top' || side === 'bottom') && 'max-h-[calc(100dvh-2rem)]',
        side === 'bottom' && 'rounded-t-xl pb-[env(safe-area-inset-bottom)]',
        side === 'top' && 'rounded-b-xl',
        className,
      )}
      {...props}
    >
      {children}
      {showCloseButton ? (
        <SheetClosePrimitive asChild>
          <Button
            data-slot="sheet-close-button"
            variant="ghost"
            size="icon-sm"
            aria-label={closeLabel}
            className="absolute top-3 right-3"
          >
            <XIcon />
          </Button>
        </SheetClosePrimitive>
      ) : null}
    </SheetContentPrimitive>
  );
}

function SheetHeader({ className, ...props }: SheetHeaderProps) {
  return (
    <SheetHeaderPrimitive
      className={cn('in-data-[close-button=true]:pr-10', className)}
      {...props}
    />
  );
}

function SheetFooter(props: SheetFooterProps) {
  return <SheetFooterPrimitive {...props} />;
}

function SheetTitle(props: SheetTitleProps) {
  return <SheetTitlePrimitive {...props} />;
}

function SheetDescription(props: SheetDescriptionProps) {
  return <SheetDescriptionPrimitive {...props} />;
}

function SheetClose(props: SheetCloseProps) {
  return <SheetClosePrimitive {...props} />;
}

export {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
};
