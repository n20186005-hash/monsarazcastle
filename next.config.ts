import createNextIntlPlugin from 'next-intl/plugin';
import type { NextConfig } from 'next';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

// The root "/" request is handled by src/middleware.ts and redirected to the
// default locale (Portuguese, "/pt").
const nextConfig: NextConfig = {};

export default withNextIntl(nextConfig);
