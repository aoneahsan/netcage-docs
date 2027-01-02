/**
 * Builds the site: English into `build/`, then every other written language into `build/<locale>/`.
 *
 * Each language is a Docusaurus process of its own, with its own working folder. `docusaurus build` alone would build
 * them one after another in one process, and `@easyops-cn/docusaurus-search-local` sets its word splitting up once per
 * process (its `buildIndex.js`), so every language after English would get an index that cannot find its words.
 *
 * `node plugins/build-locales.mts [locale…]` builds only the languages named; English empties `build/` first.
 */
import {spawn} from 'node:child_process';
import {existsSync, readdirSync, readFileSync, rmSync} from 'node:fs';
import {availableParallelism, loadavg} from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {ENGLISH, isLocale, LOCALES} from '../src/i18n/locales.ts';
import {writtenLocales} from '../src/i18n/read-words.mts';
import {wordProblems} from './words-gate.mts';

const siteDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const buildDir = path.join(siteDir, 'build');
/** Run by this same Node: Windows can't start what `node_modules/.bin` holds. */
const docusaurus = path.join(siteDir, 'node_modules', '@docusaurus', 'core', 'bin', 'docusaurus.mjs');
/** What one language's build takes at its peak. */
const MB_EACH = 3072;

const written = writtenLocales(siteDir, LOCALES);
const asked = process.argv.slice(2);
const unknown = asked.filter((locale) => !isLocale(locale) || !written.includes(locale));
if (unknown.length > 0) throw new Error(`not a written language: ${unknown.join(', ')}`);
const locales = asked.length > 0 ? written.filter((locale) => asked.includes(locale)) : written;

function build(locale: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const started = Date.now();
    const lines: string[] = [];
    const child = spawn(process.execPath, [docusaurus, 'build', '--locale', locale], {
      cwd: siteDir,
      env: {
        ...process.env,
        NODE_OPTIONS: '--no-experimental-webstorage',
        DOCUSAURUS_CURRENT_LOCALE: locale,
        // English keeps the ordinary folder: `seo/finish.mjs` reads the pages' first dates there.
        DOCUSAURUS_GENERATED_FILES_DIR_NAME: locale === ENGLISH ? '.docusaurus' : `.docusaurus-${locale}`,
      },
    });
    const keep = (chunk: Buffer): void => void lines.push(chunk.toString());
    child.stdout.on('data', keep);
    child.stderr.on('data', keep);
    child.on('error', reject);
    child.on('close', (code) => {
      const said = lines.join('');
      const clean = code === 0 && !said.includes('[WARNING]');
      process.stdout.write(`${clean ? '' : said}${locale}: ${code === 0 ? 'built' : 'failed'} in ${Math.round((Date.now() - started) / 1000)} s\n`);
      if (clean) resolve();
      else reject(new Error(`${locale}: ${code === 0 ? 'the build gave a warning' : `docusaurus ended with ${code}`}`));
    });
  });
}

/** Memory the machine can give without swapping, in MB. */
function memoryFree(): number {
  const info = existsSync('/proc/meminfo') ? /MemAvailable:\s+(\d+)/.exec(readFileSync('/proc/meminfo', 'utf8'))?.[1] : undefined;
  return info === undefined ? MB_EACH : Number(info) / 1024;
}

/** How many languages this machine can build at once beside whatever else it is doing. */
const room = (): number =>
  Math.max(1, Math.min(3, Math.floor((availableParallelism() - (loadavg()[0] ?? 0)) / 2), Math.floor(memoryFree() / MB_EACH) - 1));

const problems = wordProblems(siteDir, locales);
if (problems.length > 0) {
  process.stderr.write(`words: ${problems.length} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
  process.exit(1);
}
process.stdout.write(`words: ${locales.length} language(s) complete\n`);

// English is `build/` itself and empties it, so it goes first and alone.
if (locales.includes(ENGLISH)) await build(ENGLISH);
const waiting = locales.filter((locale) => locale !== ENGLISH);
await Promise.all(
  Array.from({length: room()}, async () => {
    for (let locale = waiting.shift(); locale !== undefined; locale = waiting.shift()) await build(locale);
  }),
);

// Files that belong to the site and not to a language come along with every language's static folder.
for (const locale of written.filter((code) => code !== ENGLISH)) {
  const folder = path.join(buildDir, locale);
  if (!existsSync(folder)) continue;
  for (const name of readdirSync(folder)) if (name === 'CNAME' || name === '404.html' || name.endsWith('.txt')) rmSync(path.join(folder, name));
}
