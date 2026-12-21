import type { NextConfig } from 'next';
import createMDX from '@next/mdx';
import { bookingConfigWarning } from './src/lib/contact';

// A wrong booking URL in Vercel must show up in the build log, not fail silently.
const bookingWarning = bookingConfigWarning(process.env.NEXT_PUBLIC_BOOKING_URL);
if (bookingWarning) console.warn(`\n⚠️  ${bookingWarning}\n`);

const withMDX = createMDX({
  extension: /\.mdx?$/,
});

const nextConfig: NextConfig = {
  pageExtensions: ['ts', 'tsx', 'mdx'],
  turbopack: {
    root: __dirname,
  },
  async redirects() {
    return [
      { source: '/home', destination: '/', permanent: true },
      // Inbound links carry a typo'd path; GSC reports it as a 404.
      { source: '/bmf/pivacy', destination: '/bmf/privacy', permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: '/bmf/privacy', destination: '/bmf/privacy.html' }];
  },
};

export default withMDX(nextConfig);
