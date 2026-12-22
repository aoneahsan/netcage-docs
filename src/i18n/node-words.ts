/** The words for code that runs in Node: the site's configuration and its plugins. */
import {ENGLISH, isLocale, LOCALES, type Locale} from './locales';
import {readFolder, wordsDir, writtenLocales} from './read-words.mts';

/** The languages written so far, English first. */
export const writtenIn = (siteDir: string): Locale[] => writtenLocales(siteDir, LOCALES);

/** The language being built: `plugins/build-locales.mts` runs one Docusaurus build per language and names it here. */
export function currentLocale(): Locale {
  const asked = process.env.DOCUSAURUS_CURRENT_LOCALE;
  return isLocale(asked) ? asked : ENGLISH;
}

/** A reader for one language's words, over all its files. A missing word stops the build. */
export function nodeWords(siteDir: string, locale: Locale): (key: string, holes?: Readonly<Record<string, string | number>>) => string {
  const words = readFolder(wordsDir(siteDir, locale));
  return (key, holes = {}) => {
    const said = words[key];
    if (said === undefined) throw new Error(`words: "${key}" is not in src/words/${locale}`);
    return said.replace(/\{(\w+)\}/g, (hole, name: string) => String(holes[name] ?? hole));
  };
}
