/**
 * What a language owes before the site is built with it: every key of `src/words/en-GB` with the same `{names}`, links,
 * bold words and code, and every page of `docs/` translated whole, with the same headings, addresses and tables. The
 * build runs it first; `node plugins/words-gate.mts` runs it alone, and a locale after it checks that one, written or not.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ENGLISH, LOCALES} from '../src/i18n/locales.ts';
import {readWords, wordsDir, writtenLocales, type Words} from '../src/i18n/read-words.mts';

/** Records that share `docs/` and are never published (`DOCS_EXCLUDE` in docusaurus.config.ts). */
const RECORDS = /^(?:PACKAGES\.md|search-consoles\/)/;
/** The words of the search box and the sidebar's sections, which Docusaurus reads from its own files. */
const THEME_FILES = ['code.json', path.join('docusaurus-plugin-content-docs', 'current.json')];

const read = (file: string): string => readFileSync(file, 'utf8');
const markdownIn = (dir: string): string[] =>
  existsSync(dir)
    ? readdirSync(dir, {recursive: true, encoding: 'utf8'}).map((file) => file.split(path.sep).join('/')).filter((file) => file.endsWith('.md') && !RECORDS.test(file))
    : [];

const all = (text: string, pattern: RegExp): string[] => [...text.matchAll(pattern)].map((match) => match[1] ?? match[0]);

/** What a translated sentence must keep: its names, its addresses, its code, and as many bold runs. */
const kept = (sentence: string): string =>
  [...all(sentence, /\{\w+\}/g), ...all(sentence, /\]\(([^)\s]+)\)/g), ...all(sentence, /`[^`]+`/g), ...all(sentence, /\*\*[^*]+\*\*/g).map(() => '**')].toSorted().join(' ');

/** A page's bones: everything in it that is not words. */
export function bones(source: string): Record<string, string> {
  const front = /^---\n([\s\S]*?)\n---\n/.exec(source)?.[1] ?? '';
  const body = source.slice(front.length + 8).replace(/<!--[\s\S]*?-->/g, '');
  const prose = body.replace(/^```[\s\S]*?^```/gm, '').replace(/<head>[\s\S]*?<\/head>/g, '');
  return {
    'front matter': front.split('\n').filter((line) => /^(?:id|slug|sidebar_position|tags|last_update|\s+date|image|hide_)/.test(line)).join('\n'),
    headings: [...prose.matchAll(/^(#{1,6}) .*?(?:\{\/\* #(\S+) \*\/\})?\s*$/gm)].map(([, level = '', id = '']) => `${level}${id}`).join(' '),
    links: all(prose, /\]\(([^)\s]+)/g).toSorted().join(' '),
    components: all(prose, /<[A-Z]\w*[^>]*>|^import .*|^:::\w+|<time [^>]*>/gm).join(' '),
    'table rows': all(prose, /^\|.*$/gm).map((row) => row.split('|').length).join(' '),
    'list items': String(all(prose, /^\s*(?:[-*]|\d+\.) /gm).length),
    // A `text` block is a menu path, so it is words: it keeps its place, its steps and nothing else.
    'code blocks': all(body, /^```[\s\S]*?^```/gm).map((block) => (block.startsWith('```text\n') ? `text ${String(block.split(/[▸◂]/).length)}` : block)).join('\n'),
    'questions in the head': String(all(body, /"@type":"Question"/g).length),
  };
}

function pageProblems(siteDir: string, locale: string, pages: readonly string[]): string[] {
  const folder = path.join(siteDir, 'i18n', locale, 'docusaurus-plugin-content-docs', 'current');
  const problems = markdownIn(folder).filter((page) => !pages.includes(page)).map((page) => `${locale}: ${page} is not a page of docs/`);
  for (const page of pages) {
    const file = path.join(folder, page);
    if (!existsSync(file)) {
      problems.push(`${locale}: ${page} is not translated`);
      continue;
    }
    const source = read(path.join(siteDir, 'docs', page));
    const theirs = read(file);
    const mine = bones(theirs);
    for (const [part, value] of Object.entries(bones(source))) if (mine[part] !== value) problems.push(`${locale}: ${page} has different ${part}: ${firstDifference(value, mine[part] ?? '')}`);
    const lines = new Set(source.split('\n').filter((line) => /[a-z]{3,} [a-z]{2,} [a-z]{3,}/.test(line) && !/^(?:import|tags:)/.test(line)));
    const left = theirs.split('\n').find((line) => lines.has(line));
    if (left !== undefined) problems.push(`${locale}: ${page} still has the English line “${left.slice(0, 70)}”`);
  }
  return problems;
}

function firstDifference(want: string, got: string): string {
  const wanted = want.split(/[ \n]/);
  const given = got.split(/[ \n]/);
  const at = wanted.findIndex((item, index) => item !== given[index]);
  return at === -1 ? `“${given[wanted.length]}” is extra` : `“${wanted[at]}” expected, “${given[at] ?? 'nothing'}” found`;
}

/** One form for each plural category, split by |. A form may leave the number out only when it stands for a single number: Russian's "one" is also 21. */
function pluralLoss(source: string, theirs: string, locale: string): string {
  const rules = new Intl.PluralRules(locale);
  const {pluralCategories} = rules.resolvedOptions();
  const alone = (name: string): boolean => Array.from({length: 200}, (_, count) => rules.select(count)).filter((category) => category === name).length === 1;
  const order = ['zero', 'one', 'two', 'few', 'many', 'other'].filter((name) => pluralCategories.some((category) => category === name));
  const forms = theirs.split('|');
  if (forms.length !== order.length) return `has ${forms.length} forms, not ${order.length}`;
  const wanted = kept(source.split('|').at(-1) ?? '');
  const bare = order.find((name, index) => !alone(name) && kept(forms[index] ?? '') !== wanted);
  return bare === undefined ? '' : `loses “${wanted}” in the form for “${bare}”`;
}

function wordsProblems(file: string, en: Words, said: Words, locale: string): string[] {
  const problems = Object.keys(said).filter((key) => en[key] === undefined).map((key) => `${locale}/${file}: "${key}" is not an English key`);
  for (const [key, sentence] of Object.entries(en)) {
    const theirs = said[key]?.trim();
    if (!theirs) problems.push(`${locale}/${file}: "${key}" is missing`);
    else if (key.endsWith('.plurals')) {
      const lost = pluralLoss(sentence, theirs, locale);
      if (lost !== '') problems.push(`${locale}/${file}: "${key}" ${lost}`);
    } else if (kept(theirs) !== kept(sentence)) problems.push(`${locale}/${file}: "${key}" keeps “${kept(theirs)}”, not “${kept(sentence)}”`);
    else if (theirs === sentence && sentence.split(' ').length > 5) problems.push(`${locale}/${file}: "${key}" is still English`);
  }
  return problems;
}

/** Docusaurus's own files: `{id: {message, description}}`. */
const messages = (file: string): Words =>
  existsSync(file) ? Object.fromEntries(Object.entries(JSON.parse(read(file)) as Record<string, {message: string}>).map(([id, {message}]) => [id, message])) : {};

/**
 * @param siteDir - the docs site root
 * @param locales - the languages the site is built in
 * @returns what is missing or broken, empty when every language is whole
 */
export function wordProblems(siteDir: string, locales: readonly string[]): string[] {
  const pages = markdownIn(path.join(siteDir, 'docs'));
  if (pages.length < 30) return [`only ${pages.length} English pages found under docs/`];
  const problems = pages.flatMap((page) => {
    const open = read(path.join(siteDir, 'docs', page)).replace(/^```[\s\S]*?^```/gm, '').match(/^#{2,6} (?!.*\{\/\* #\S+ \*\/\}\s*$).*$/m);
    return open ? [`docs/${page}: “${open[0]}” has no {/* #id */}, so its address would change with the language`] : [];
  });
  const english = wordsDir(siteDir, ENGLISH);
  for (const locale of locales.filter((code) => code !== ENGLISH)) {
    for (const file of readdirSync(english)) {
      const mine = path.join(wordsDir(siteDir, locale), file);
      problems.push(...wordsProblems(file, readWords(path.join(english, file)), existsSync(mine) ? readWords(mine) : {}, locale));
    }
    for (const file of THEME_FILES) problems.push(...wordsProblems(file, messages(path.join(siteDir, 'i18n', ENGLISH, file)), messages(path.join(siteDir, 'i18n', locale, file)), locale));
    problems.push(...pageProblems(siteDir, locale, pages));
  }
  return problems;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const asked = process.argv.slice(2);
  const locales = asked.length > 0 ? asked : writtenLocales(siteDir, LOCALES);
  const problems = wordProblems(siteDir, locales);
  for (const problem of problems.slice(0, 60)) process.stderr.write(`${problem}\n`);
  process.stdout.write(`words: ${locales.join(', ')}: ${problems.length} problem(s)\n`);
  if (problems.length > 0) process.exit(1);
}
