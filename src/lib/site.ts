export const SITE = {
  name: 'Singapore Political Compass',
  shortName: 'SG Compass',
  description:
    'Rate 35 statements drawn from real proposals by Singapore’s parties and politicians, and see where you stand — next to the PAP, Workers’ Party, PSP and SDP, the politicians closest to your views, and parties around the world.',
  /**
   * Canonical address for absolute link-preview URLs: NEXT_PUBLIC_SITE_URL if set, else the
   * project's production domain when built on Vercel, else the Cloudflare Pages address.
   * (Share links use the visitor's own origin, so they work on any host.)
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'https://sg-political-compass.pages.dev'),
  updated: 'December 2026',
};
