# BOAZ PROPERTY

Built on Trust, Rooted in Faith.

Multilingual (th, en, ru, zh, de, no, fr, it) real-estate website/PWA for Thailand.
Independent project: no code, data or keys shared with any other site.

## Develop
```bash
npm ci
npm run dev      # local
npm run build    # static build into dist/ + SEO lint (fails on errors)
```

## Launch switch
Every page is `noindex` until the repository variable `PUBLIC_LAUNCHED=true` is set
(Settings → Secrets and variables → Actions → Variables). Only languages with `indexed: true`
in `src/i18n/langs.ts` (th, en) get hreflang + sitemap entries after launch.

## Deploy
GitHub Actions (`.github/workflows/deploy.yml`) builds and publishes to GitHub Pages on push to `main`.
Custom domain: `public/CNAME` = boazproperty.com.

## Status
Skeleton only: home page per language, 404, sitemap, robots, manifest, service worker.
Non-Thai/English texts are AI drafts and not human-reviewed.
