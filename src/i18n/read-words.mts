import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';

export type Words = Readonly<Record<string, string>>;

const isWords = (value: unknown): value is Words =>
  typeof value === 'object' && value !== null && Object.values(value).every((sentence) => typeof sentence === 'string');

/** One words file: keys and sentences, and nothing else. */
export function readWords(file: string): Words {
  const said: unknown = JSON.parse(readFileSync(file, 'utf8'));
  if (!isWords(said)) throw new Error(`words: ${file} holds something other than sentences`);
  return said;
}

export const wordsDir = (siteDir: string, locale: string): string => path.join(siteDir, 'src', 'words', locale);

/** Every sentence of one language, over all its files. */
export const readFolder = (dir: string): Words =>
  Object.assign({}, ...readdirSync(dir).filter((name) => name.endsWith('.json')).map((name) => readWords(path.join(dir, name)))) as Words;

/** The languages written so far, English first. A language joins the site when its words folder is there. */
export const writtenLocales = <Code extends string>(siteDir: string, locales: readonly Code[]): Code[] =>
  locales.filter((locale) => existsSync(wordsDir(siteDir, locale)));
