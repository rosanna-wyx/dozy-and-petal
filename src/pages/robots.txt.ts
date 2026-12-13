import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL || '/';
  const cleanBase = base.endsWith('/') ? base.slice(0, -1) : base;
  const confirmedSite = process.env.PUBLIC_CONFIRMED_SITE_URL || site?.toString();
  const origin = confirmedSite ? confirmedSite.replace(/\/+$/, '') : '';
  const sitemapLine = origin
    ? `Sitemap: ${origin}${cleanBase}/sitemap-index.xml\n`
    : '';

  const body = `User-agent: *\nAllow: /\n${sitemapLine}`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
