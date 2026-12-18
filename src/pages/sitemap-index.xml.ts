import type { APIRoute } from 'astro';
import { CONTENT_UPDATED, LANGS, LAUNCHED, SITE } from '../i18n/langs';

export const GET: APIRoute = () => {
  // Only indexed languages are listed, and only after launch.
  const langs = LAUNCHED ? LANGS.filter((l) => l.indexed) : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${langs
    .map((l) => `  <sitemap><loc>${SITE}/sitemap-${l.code}.xml</loc><lastmod>${CONTENT_UPDATED}</lastmod></sitemap>`)
    .join('\n')}\n</sitemapindex>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
