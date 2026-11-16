import { BriefcaseBusiness, Wallet } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type PortfolioApp = {
  /** Stable id, also used as the React key. */
  slug: string;
  name: string;
  description: string;
  /** Production URL of the deployed app. */
  url: string;
  /** Where a visitor can try the app without an account (e.g. a sign-in page with a demo button). */
  demoUrl?: string;
  status: 'live' | 'in-progress';
  stack: readonly string[];
  icon: LucideIcon;
};

/** Apps shown on the portfolio page. Add new apps here; order is display order. */
export const portfolioApps: readonly PortfolioApp[] = [
  {
    slug: 'family-budget',
    name: 'Family Budget',
    description:
      'Shared family budget: income and expenses per family member, categories, monthly limits with warnings, and an analytics dashboard with charts. Mobile-first, Ukrainian and English.',
    url: 'https://family-budget-sigma-indol.vercel.app',
    demoUrl: 'https://family-budget-sigma-indol.vercel.app/sign-in',
    status: 'live',
    stack: ['Next.js 16', 'Postgres', 'Drizzle', 'Better Auth', 'next-intl', 'PWA'],
    icon: Wallet,
  },
  {
    slug: 'job-tracker',
    name: 'Job Tracker',
    description:
      'Track job applications from wishlist to offer: a drag-and-drop kanban board by status, application timelines, and a dashboard with funnel, response rate and weekly activity charts.',
    url: 'https://job-tracker-gamma-puce.vercel.app',
    demoUrl: 'https://job-tracker-gamma-puce.vercel.app/sign-in',
    status: 'live',
    stack: ['Next.js 15', 'Postgres', 'Prisma', 'Auth.js', 'dnd-kit', 'Recharts'],
    icon: BriefcaseBusiness,
  },
];
