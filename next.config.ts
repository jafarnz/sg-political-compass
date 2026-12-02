import type { NextConfig } from 'next';

/**
 * Fully static site: every page is pre-rendered at build time and results are
 * computed in the browser, so there is no server, API or database. `next build`
 * writes the site to `out/`, which can be deployed to Cloudflare Pages (see
 * README) or any static host.
 */
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
