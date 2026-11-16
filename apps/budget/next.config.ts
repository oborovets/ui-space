import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

// Hosts of BETTER_AUTH_TRUSTED_ORIGINS (e.g. http://192.168.0.104:3001) may load dev assets,
// so the app can be opened from a phone on the LAN during `next dev`.
const devOriginHosts = (process.env.BETTER_AUTH_TRUSTED_ORIGINS ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter((origin) => origin !== '')
  .flatMap((origin) => {
    try {
      return [new URL(origin).hostname];
    } catch {
      return [];
    }
  });

const nextConfig: NextConfig = { agentRules: false, allowedDevOrigins: devOriginHosts };

export default withNextIntl(nextConfig);
