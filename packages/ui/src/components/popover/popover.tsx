import type * as React from 'react';

import {
  Popover as PopoverPrimitive,
  PopoverAnchor as PopoverAnchorPrimitive,
  PopoverContent as PopoverContentPrimitive,
  PopoverTrigger as PopoverTriggerPrimitive,
} from '../../primitives/popover';

export type PopoverProps = React.ComponentProps<typeof PopoverPrimitive>;
export type PopoverTriggerProps = React.ComponentProps<typeof PopoverTriggerPrimitive>;
export type PopoverContentProps = React.ComponentProps<typeof PopoverContentPrimitive>;
export type PopoverAnchorProps = React.ComponentProps<typeof PopoverAnchorPrimitive>;

function Popover(props: PopoverProps) {
  return <PopoverPrimitive {...props} />;
}

function PopoverTrigger(props: PopoverTriggerProps) {
  return <PopoverTriggerPrimitive {...props} />;
}

/**
 * Renders `role="dialog"`: give it `aria-label` or `aria-labelledby` (e.g. a heading inside).
 * `className` and `ref` target the portalled content element.
 */
function PopoverContent(props: PopoverContentProps) {
  return <PopoverContentPrimitive {...props} />;
}

function PopoverAnchor(props: PopoverAnchorProps) {
  return <PopoverAnchorPrimitive {...props} />;
}

export { Popover, PopoverAnchor, PopoverContent, PopoverTrigger };
