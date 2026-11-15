import type * as React from 'react';

import { cn } from '../../lib/cn';
import {
  Tabs as TabsPrimitive,
  TabsContent as TabsContentPrimitive,
  TabsList as TabsListPrimitive,
  TabsTrigger as TabsTriggerPrimitive,
} from '../../primitives/tabs';

export type TabsProps = React.ComponentProps<typeof TabsPrimitive>;
export type TabsListProps = React.ComponentProps<typeof TabsListPrimitive>;
export type TabsTriggerProps = React.ComponentProps<typeof TabsTriggerPrimitive>;
export type TabsContentProps = React.ComponentProps<typeof TabsContentPrimitive>;

function Tabs(props: TabsProps) {
  return <TabsPrimitive {...props} />;
}

/**
 * Give it `aria-label` (or `aria-labelledby`) when the page has more than one tablist or no
 * visible heading names it. For many tabs pass `className="max-w-full justify-start overflow-x-auto"`.
 */
function TabsList(props: TabsListProps) {
  return <TabsListPrimitive {...props} />;
}

function TabsTrigger(props: TabsTriggerProps) {
  return <TabsTriggerPrimitive {...props} />;
}

/** Keeps a visible focus ring (the upstream `outline-none` hid it); panels stay focusable. */
function TabsContent({ className, ...props }: TabsContentProps) {
  return (
    <TabsContentPrimitive
      className={cn('rounded-md focus-visible:ring-[3px] focus-visible:ring-ring/50', className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
