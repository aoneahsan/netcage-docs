/**
 * The ten languages of these docs, in the order every list shows them; the NetCage website and app have the same ten.
 *
 * English is `en-GB`, not `en`: Docusaurus hands this tag to `Intl`, and a bare `en` writes American dates. `format` is
 * what dates and numbers are written with. `search` is what the search index splits words by: the splitters for Arabic,
 * Chinese and Russian drop Latin letters, so "VPN" would find nothing there without English beside them, and Urdu has
 * no splitter of its own, so it takes the Persian-script one.
 */
export const LOCALES = ['en-GB', 'zh-Hans', 'hi', 'es', 'ar', 'fr', 'pt-BR', 'ru', 'ja', 'ur'] as const;
export type Locale = (typeof LOCALES)[number];
export const ENGLISH: Locale = 'en-GB';

export interface LocaleMeta {
  readonly label: string;
  readonly dir: 'ltr' | 'rtl';
  readonly format: string;
  readonly search: readonly string[];
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  'en-GB': {label: 'English', dir: 'ltr', format: 'en-GB', search: ['en']},
  'zh-Hans': {label: '简体中文', dir: 'ltr', format: 'zh-Hans-CN', search: ['en', 'zh']},
  hi: {label: 'हिन्दी', dir: 'ltr', format: 'hi-IN-u-nu-latn', search: ['hi']},
  es: {label: 'Español', dir: 'ltr', format: 'es-419', search: ['es']},
  ar: {label: 'العربية', dir: 'rtl', format: 'ar-u-nu-latn', search: ['en', 'ar']},
  fr: {label: 'Français', dir: 'ltr', format: 'fr-FR', search: ['fr']},
  'pt-BR': {label: 'Português (Brasil)', dir: 'ltr', format: 'pt-BR', search: ['pt']},
  ru: {label: 'Русский', dir: 'ltr', format: 'ru-RU', search: ['en', 'ru']},
  ja: {label: '日本語', dir: 'ltr', format: 'ja-JP', search: ['ja']},
  ur: {label: 'اردو', dir: 'rtl', format: 'ur-PK-u-nu-latn', search: ['fa']},
};

export const isLocale = (value: unknown): value is Locale => LOCALES.some((locale) => locale === value);

/** Where a page of this site is, in one language: `/faq/` is `/ar/faq/` in Arabic. */
export const localPath = (locale: Locale, path: string): string => (locale === ENGLISH ? path : `/${locale}${path}`);

const WEBSITE = 'https://netcage.aoneahsan.com';
/** Website addresses that have one form in every language (`UNPREFIXED` there), and the APK's. */
const ONE_FORM = /^\/(?:account|admin|checkout|p|download|downloads)(?:\/|$)|\.\w+$/;

/**
 * A website page in the reader's language: `/pricing` is `/ar/pricing` in Arabic. Any other link is returned as it is, one
 * that already names a language included.
 */
export function inReadersLanguage(href: string, locale: Locale): string {
  if (locale === ENGLISH || !(href === WEBSITE || href.startsWith(`${WEBSITE}/`))) return href;
  const path = href.slice(WEBSITE.length).replace(/^\/(?=$|[?#])/, '');
  const page = path.replace(/[?#].*$/, '');
  return ONE_FORM.test(page) || isLocale(page.split('/')[1]) ? href : `${WEBSITE}/${locale}${path}`;
}
