import {
  Baby,
  Book,
  Briefcase,
  Bus,
  Car,
  CircleEllipsis,
  Coffee,
  Dumbbell,
  Film,
  Fuel,
  Gift,
  GraduationCap,
  HeartPulse,
  House,
  Laptop,
  PawPrint,
  PiggyBank,
  Pill,
  Plane,
  ShoppingCart,
  Shirt,
  Smartphone,
  Sofa,
  Tag,
  Train,
  Undo2,
  Utensils,
  Wallet,
  Wifi,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { createElement } from 'react';

import type { IconKey } from '@/lib/category-icon-keys';

const ICONS: Record<IconKey, LucideIcon> = {
  'shopping-cart': ShoppingCart,
  utensils: Utensils,
  bus: Bus,
  car: Car,
  house: House,
  wifi: Wifi,
  'heart-pulse': HeartPulse,
  shirt: Shirt,
  baby: Baby,
  'graduation-cap': GraduationCap,
  film: Film,
  gift: Gift,
  sofa: Sofa,
  'paw-print': PawPrint,
  'circle-ellipsis': CircleEllipsis,
  briefcase: Briefcase,
  laptop: Laptop,
  'undo-2': Undo2,
  'piggy-bank': PiggyBank,
  fuel: Fuel,
  plane: Plane,
  smartphone: Smartphone,
  dumbbell: Dumbbell,
  book: Book,
  wallet: Wallet,
  tag: Tag,
  coffee: Coffee,
  pill: Pill,
  train: Train,
};

function resolveIcon(icon: string | null): LucideIcon {
  return icon !== null && icon in ICONS ? ICONS[icon as IconKey] : Tag;
}

export function CategoryIcon({
  icon,
  className,
}: Readonly<{ icon: string | null; className?: string }>) {
  return createElement(resolveIcon(icon), { className, 'aria-hidden': true });
}
