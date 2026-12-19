import type { APIRoute } from 'astro';
import { CONTENT_UPDATED, LANGS, LAUNCHED, SITE } from '../i18n/langs';
import { SLUGS } from '../i18n/pages';
import { LEGAL_SLUGS } from '../i18n/legal';

export function getStaticPaths() {
  return LANGS.filter((l) => l.indexed).map((l) => ({ params: { lang: l.code } }));
}

export const GET: APIRoute = ({ params }) => {
  const code = params.lang!;
  const alts = LANGS.filter((l) => l.indexed);
  const urls = LAUNCHED
    ? ['', ...SLUGS, ...LEGAL_SLUGS].map(
        (s) =>
          `  <url>\n    <loc>${SITE}/${code}/${s ? `${s}/` : ''}</loc>\n    <lastmod>${CONTENT_UPDATED}</lastmod>\n${alts
            .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.htmlLang}" href="${SITE}/${a.code}/${s ? `${s}/` : ''}"/>`)
            .join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/th/${s ? `${s}/` : ''}"/>\n  </url>`,
      )
    : [];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
