import type * as React from 'react';

import {
  DropdownMenu as DropdownMenuPrimitive,
  DropdownMenuTrigger as DropdownMenuTriggerPrimitive,
  DropdownMenuContent as DropdownMenuContentPrimitive,
  DropdownMenuGroup as DropdownMenuGroupPrimitive,
  DropdownMenuLabel as DropdownMenuLabelPrimitive,
  DropdownMenuItem as DropdownMenuItemPrimitive,
  DropdownMenuCheckboxItem as DropdownMenuCheckboxItemPrimitive,
  DropdownMenuRadioGroup as DropdownMenuRadioGroupPrimitive,
  DropdownMenuRadioItem as DropdownMenuRadioItemPrimitive,
  DropdownMenuSeparator as DropdownMenuSeparatorPrimitive,
  DropdownMenuShortcut as DropdownMenuShortcutPrimitive,
  DropdownMenuSub as DropdownMenuSubPrimitive,
  DropdownMenuSubTrigger as DropdownMenuSubTriggerPrimitive,
  DropdownMenuSubContent as DropdownMenuSubContentPrimitive,
} from '../../primitives/dropdown-menu';

export type DropdownMenuProps = React.ComponentProps<typeof DropdownMenuPrimitive>;
export type DropdownMenuTriggerProps = React.ComponentProps<typeof DropdownMenuTriggerPrimitive>;
export type DropdownMenuContentProps = React.ComponentProps<typeof DropdownMenuContentPrimitive>;
export type DropdownMenuGroupProps = React.ComponentProps<typeof DropdownMenuGroupPrimitive>;
export type DropdownMenuLabelProps = React.ComponentProps<typeof DropdownMenuLabelPrimitive>;
export type DropdownMenuItemProps = React.ComponentProps<typeof DropdownMenuItemPrimitive>;
export type DropdownMenuCheckboxItemProps = React.ComponentProps<
  typeof DropdownMenuCheckboxItemPrimitive
>;
export type DropdownMenuRadioGroupProps = React.ComponentProps<
  typeof DropdownMenuRadioGroupPrimitive
>;
export type DropdownMenuRadioItemProps = React.ComponentProps<
  typeof DropdownMenuRadioItemPrimitive
>;
export type DropdownMenuSeparatorProps = React.ComponentProps<
  typeof DropdownMenuSeparatorPrimitive
>;
export type DropdownMenuShortcutProps = React.ComponentProps<typeof DropdownMenuShortcutPrimitive>;
export type DropdownMenuSubProps = React.ComponentProps<typeof DropdownMenuSubPrimitive>;
export type DropdownMenuSubTriggerProps = React.ComponentProps<
  typeof DropdownMenuSubTriggerPrimitive
>;
export type DropdownMenuSubContentProps = React.ComponentProps<
  typeof DropdownMenuSubContentPrimitive
>;

function DropdownMenu(props: DropdownMenuProps) {
  return <DropdownMenuPrimitive {...props} />;
}

function DropdownMenuTrigger(props: DropdownMenuTriggerProps) {
  return <DropdownMenuTriggerPrimitive {...props} />;
}

/** `className` and `ref` target the portalled content element. */
function DropdownMenuContent(props: DropdownMenuContentProps) {
  return <DropdownMenuContentPrimitive {...props} />;
}

function DropdownMenuGroup(props: DropdownMenuGroupProps) {
  return <DropdownMenuGroupPrimitive {...props} />;
}

function DropdownMenuLabel(props: DropdownMenuLabelProps) {
  return <DropdownMenuLabelPrimitive {...props} />;
}

function DropdownMenuItem(props: DropdownMenuItemProps) {
  return <DropdownMenuItemPrimitive {...props} />;
}

function DropdownMenuCheckboxItem(props: DropdownMenuCheckboxItemProps) {
  return <DropdownMenuCheckboxItemPrimitive {...props} />;
}

function DropdownMenuRadioGroup(props: DropdownMenuRadioGroupProps) {
  return <DropdownMenuRadioGroupPrimitive {...props} />;
}

function DropdownMenuRadioItem(props: DropdownMenuRadioItemProps) {
  return <DropdownMenuRadioItemPrimitive {...props} />;
}

function DropdownMenuSeparator(props: DropdownMenuSeparatorProps) {
  return <DropdownMenuSeparatorPrimitive {...props} />;
}

function DropdownMenuShortcut(props: DropdownMenuShortcutProps) {
  return <DropdownMenuShortcutPrimitive {...props} />;
}

function DropdownMenuSub(props: DropdownMenuSubProps) {
  return <DropdownMenuSubPrimitive {...props} />;
}

function DropdownMenuSubTrigger(props: DropdownMenuSubTriggerProps) {
  return <DropdownMenuSubTriggerPrimitive {...props} />;
}

function DropdownMenuSubContent(props: DropdownMenuSubContentProps) {
  return <DropdownMenuSubContentPrimitive {...props} />;
}

export {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuTrigger,
};
