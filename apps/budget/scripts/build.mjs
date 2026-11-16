import { spawnSync } from 'node:child_process';
import console from 'node:console';
import process from 'node:process';

function run(command, args) {
  const result = spawnSync(command, args, { stdio: 'inherit' });
  if (result.error) {
    console.error(result.error);
    process.exit(1);
  }
  if (result.status !== 0) process.exit(result.status ?? 1);
}

if (process.env.VERCEL_ENV === 'production') {
  console.warn('Production build: applying database migrations.');
  run('drizzle-kit', ['migrate']);
} else {
  console.warn('Skipping database migrations (not a Vercel production build).');
}

run('next', ['build']);
