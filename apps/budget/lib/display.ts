export type CategoryNameParts = { key: string | null; name: string | null };

export function categoryLabel(category: CategoryNameParts, t: (key: string) => string): string {
  return category.name ?? t(`categories.defaults.${category.key ?? ''}`);
}
