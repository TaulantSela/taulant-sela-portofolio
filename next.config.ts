import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Claude Semaphore was renamed Vibe Semaphore (2026-12); keep links to the old post address working.
  async redirects() {
    return [
      {
        source: '/blog/introducing-claude-semaphore',
        destination: '/blog/introducing-vibe-semaphore',
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hoyo.tech',
      },
      {
        protocol: 'https',
        hostname: 'ghchart.rshah.org',
      },
      {
        protocol: 'https',
        hostname: 'github-contributions.vercel.app',
      },
    ],
  },
};

// Wires the MDX loader into both Turbopack (`next dev --turbopack`) and the webpack build.
// Posts live in `content/blog/*.mdx` and are imported by `app/blog/[slug]`, not routed directly,
// so `pageExtensions` stays untouched.
const withMDX = createMDX({});

export default withMDX(nextConfig);
