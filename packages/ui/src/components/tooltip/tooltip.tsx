import { createContext, use } from 'react';
import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  Tooltip as TooltipPrimitive,
  TooltipContent as TooltipContentPrimitive,
  TooltipProvider as TooltipProviderPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from '../../primitives/tooltip';

export type TooltipProviderProps = React.ComponentProps<typeof TooltipProviderPrimitive>;
export type TooltipProps = React.ComponentProps<typeof TooltipPrimitive>;
export type TooltipTriggerProps = React.ComponentProps<typeof TooltipTriggerPrimitive>;
export type TooltipContentProps = React.ComponentProps<typeof TooltipContentPrimitive>;

const TooltipProviderContext = createContext(false);

/** Optional: share open delay across tooltips (e.g. a toolbar). `delayDuration` defaults to 300 ms. */
function TooltipProvider({ delayDuration = 300, ...props }: TooltipProviderProps) {
  return (
    <TooltipProviderContext value>
      <TooltipProviderPrimitive delayDuration={delayDuration} {...props} />
    </TooltipProviderContext>
  );
}

/** Works without a `TooltipProvider` (wraps itself in one). */
function Tooltip(props: TooltipProps) {
  const hasProvider = use(TooltipProviderContext);
  if (hasProvider) {
    return <TooltipPrimitive {...props} />;
  }
  return (
    <TooltipProvider>
      <TooltipPrimitive {...props} />
    </TooltipProvider>
  );
}

function TooltipTrigger(props: TooltipTriggerProps) {
  return <TooltipTriggerPrimitive {...props} />;
}

function TooltipContent({ className, ...props }: TooltipContentProps) {
  return <TooltipContentPrimitive className={cn('max-w-xs', className)} {...props} />;
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger };
