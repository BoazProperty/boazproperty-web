import type { APIRoute } from 'astro';
import { LAUNCHED, SITE } from '../i18n/langs';

export const GET: APIRoute = () => {
  // Before launch pages carry <meta robots noindex>; crawling stays allowed so the tag can be seen.
  const lines = ['User-agent: *', 'Allow: /'];
  if (LAUNCHED) lines.push('', `Sitemap: ${SITE}/sitemap-index.xml`);
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
