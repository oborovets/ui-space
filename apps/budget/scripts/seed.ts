import { todayIso } from '../lib/dates';
import { getDb } from '../server/db';
import { DEMO_EMAIL, DEMO_PASSWORD, resetDemoFamily } from '../server/db/demo';
import { getAppTimeZone } from '../server/env';

async function main() {
  const count = await resetDemoFamily(getDb(), { today: todayIso(getAppTimeZone()) });
  console.warn(
    `Seeded demo account: ${DEMO_EMAIL} / ${DEMO_PASSWORD} (${String(count)} transactions)`,
  );
}

main()
  .then(() => {
    process.exit(0);
  })
  .catch((error: unknown) => {
    console.error(error);
    process.exit(1);
  });
