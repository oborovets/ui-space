import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@org/ui';
import { ArrowUpRight } from 'lucide-react';

import { portfolioApps } from '../lib/apps';
import type { PortfolioApp } from '../lib/apps';

const statusLabel: Record<PortfolioApp['status'], string> = {
  live: 'Live',
  'in-progress': 'In progress',
};

function ExternalLinkText({ children }: Readonly<{ children: string }>) {
  return (
    <>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </>
  );
}

function AppCard({ app }: Readonly<{ app: PortfolioApp }>) {
  const Icon = app.icon;
  return (
    <Card className="h-full">
      <div className="flex items-start justify-between px-6">
        <span
          aria-hidden="true"
          className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary"
        >
          <Icon className="size-5" />
        </span>
        <Badge variant={app.status === 'live' ? 'default' : 'secondary'}>
          {statusLabel[app.status]}
        </Badge>
      </div>
      <CardHeader>
        <CardTitle asChild>
          <h2 className="text-lg">{app.name}</h2>
        </CardTitle>
        <CardDescription>{app.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul aria-label={`${app.name} tech stack`} className="flex flex-wrap gap-1.5">
          {app.stack.map((item) => (
            <li key={item}>
              <Badge variant="outline">{item}</Badge>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button asChild endIcon={<ArrowUpRight />}>
          <a href={app.url} target="_blank" rel="noopener noreferrer">
            <ExternalLinkText>Open app</ExternalLinkText>
          </a>
        </Button>
        {app.demoUrl ? (
          <Button asChild variant="outline">
            <a href={app.demoUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLinkText>Try the demo</ExternalLinkText>
            </a>
          </Button>
        ) : null}
      </CardFooter>
    </Card>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
      <header className="mb-8 max-w-2xl">
        <h1 className="text-3xl font-semibold tracking-tight">Apps</h1>
        <p className="mt-2 text-muted-foreground">
          A collection of apps I build and keep running. Each card opens the live app, and most have
          a demo account so you can look around without signing up. New apps will appear here as
          they ship.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioApps.map((app) => (
          <li key={app.slug}>
            <AppCard app={app} />
          </li>
        ))}
      </ul>
    </main>
  );
}
