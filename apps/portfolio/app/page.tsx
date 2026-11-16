import { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle } from '@org/ui';

export default function HomePage() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <Card>
        <CardHeader>
          <CardTitle asChild>
            <h1>Portfolio</h1>
          </CardTitle>
          <CardDescription>A minimal app built on @org/ui.</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Badge variant="secondary">Work in progress</Badge>
          <Button asChild>
            <a href="https://github.com">GitHub</a>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
