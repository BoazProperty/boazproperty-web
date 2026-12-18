// Post-build SEO checks on dist/. Fails the build (exit 1) on any error.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://boazproperty.com';
const LAUNCHED = process.env.PUBLIC_LAUNCHED === 'true';
const INDEXED = ['th', 'en'];
const errors = [];
const err = (f, m) => errors.push(`${f}: ${m}`);

function walk(d) {
  return readdirSync(d).flatMap((n) => {
    const p = join(d, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(DIST).filter((f) => f.endsWith('.html'));
const get = (html, re) => (html.match(re) || [])[1];

const pages = new Map();
for (const f of files) {
  const rel = relative(DIST, f);
  const html = readFileSync(f, 'utf8');
  pages.set(rel, html);
  const title = get(html, /<title>([^<]*)<\/title>/);
  const desc = get(html, /<meta name="description" content="([^"]*)"/);
  const robots = get(html, /<meta name="robots" content="([^"]*)"/);
  const canonical = get(html, /<link rel="canonical" href="([^"]*)"/);
  const lang = get(html, /<html lang="([^"]*)"/);
  const isLangPage = /^(th|en|ru|zh|de|no|fr|it)\//.test(rel);

  if (!title || title.length < 10 || title.length > 75) err(rel, `title length ${title ? title.length : 0} (10-75)`);
  if (!desc || desc.length < 50 || desc.length > 175) err(rel, `description length ${desc ? desc.length : 0} (50-175)`);
  if (!lang) err(rel, 'missing <html lang>');
  if (!canonical || !canonical.startsWith(SITE + '/')) err(rel, 'missing/invalid canonical');
  if (!robots) err(rel, 'missing robots meta');
  if (html.includes('{{') || html.includes('}}')) err(rel, 'unrendered template placeholder {{ }}');
  if (/<img(?![^>]*\balt=)[^>]*>/.test(html)) err(rel, 'img without alt');
  if (/<img(?![^>]*\bwidth=)[^>]*>/.test(html) || /<img(?![^>]*\bheight=)[^>]*>/.test(html)) err(rel, 'img without width/height');
  if (!rel.startsWith('404')) {
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) err(rel, `expected exactly one <h1>, found ${h1}`);
  }
  if (!LAUNCHED && robots && !robots.includes('noindex')) err(rel, 'site not launched but page is indexable');
  if (LAUNCHED && isLangPage) {
    const code = rel.split('/')[0];
    const shouldIndex = INDEXED.includes(code);
    if (shouldIndex && robots?.includes('noindex')) err(rel, 'indexed language is noindex');
    if (!shouldIndex && robots && !robots.includes('noindex')) err(rel, 'unreviewed language must stay noindex');
    if (shouldIndex) {
      for (const c of INDEXED) if (!html.includes(`hreflang="${c}"`)) err(rel, `missing hreflang ${c}`);
      if (!html.includes('hreflang="x-default"')) err(rel, 'missing hreflang x-default');
    } else if (html.includes('rel="alternate" hreflang')) err(rel, 'noindex language must not emit hreflang alternates');
  }
}
for (const need of ['index.html', '404.html', 'th/index.html', 'en/index.html', 'robots.txt', 'sitemap-index.xml', 'CNAME', 'manifest.webmanifest', 'sw.js']) {
  try { statSync(join(DIST, need)); } catch { err(need, 'missing from build output'); }
}
if (errors.length) {
  console.error(`\nSEO lint FAILED (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`SEO lint OK: ${files.length} pages checked (launched=${LAUNCHED}).`);
