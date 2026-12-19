// 8 languages. Thai = source of truth (legally binding text). `indexed` = reviewed by a human
// and allowed to be crawled once the site is launched. The others stay noindex until reviewed.
export type LangCode = 'th' | 'en' | 'ru' | 'zh' | 'de' | 'no' | 'fr' | 'it';

export interface Lang {
  code: LangCode;
  htmlLang: string;
  name: string; // native name
  indexed: boolean;
  ogLocale: string;
}

export const LANGS: Lang[] = [
  { code: 'th', htmlLang: 'th', name: 'ไทย', indexed: true, ogLocale: 'th_TH' },
  { code: 'en', htmlLang: 'en', name: 'English', indexed: true, ogLocale: 'en_GB' },
  { code: 'ru', htmlLang: 'ru', name: 'Русский', indexed: false, ogLocale: 'ru_RU' },
  { code: 'zh', htmlLang: 'zh-Hans', name: '中文', indexed: false, ogLocale: 'zh_CN' },
  { code: 'de', htmlLang: 'de', name: 'Deutsch', indexed: false, ogLocale: 'de_DE' },
  { code: 'no', htmlLang: 'nb', name: 'Norsk', indexed: false, ogLocale: 'nb_NO' },
  { code: 'fr', htmlLang: 'fr', name: 'Français', indexed: false, ogLocale: 'fr_FR' },
  { code: 'it', htmlLang: 'it', name: 'Italiano', indexed: false, ogLocale: 'it_IT' },
];

export const DEFAULT_LANG: LangCode = 'th';
export const SITE = 'https://boazproperty.com';

// Whole site stays noindex until PUBLIC_LAUNCHED=true is set at build time.
export const LAUNCHED = import.meta.env.PUBLIC_LAUNCHED === 'true';

// Update this date by hand when page content really changes (used as sitemap lastmod).
export const CONTENT_UPDATED = '2026-12-18';

// Shown small in the footer so the owner can confirm a deploy is live. Bump by hand on every change that is pushed to main.
export const SITE_VERSION = 'V39';

export const langByCode = (c: string) => LANGS.find((l) => l.code === c);
