import type * as React from 'react';

import { Separator as SeparatorPrimitive } from '../../primitives/separator';

export type SeparatorProps = React.ComponentProps<typeof SeparatorPrimitive>;

/**
 * Decorative by default (`role="none"`). Pass `decorative={false}` for a semantic
 * `role="separator"` between distinct content groups.
 */
function Separator(props: SeparatorProps) {
  return <SeparatorPrimitive {...props} />;
}

export { Separator };
