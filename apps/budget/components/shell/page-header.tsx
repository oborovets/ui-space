import type { ReactNode } from 'react';

export function PageHeader({ title, action }: Readonly<{ title: string; action?: ReactNode }>) {
  return (
    <div className="flex items-center justify-between gap-3 pb-4">
      <h1 className="text-2xl font-semibold">{title}</h1>
      {action}
    </div>
  );
}
