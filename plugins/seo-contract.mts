/**
 * The search contract for the built site. `yarn build` runs it last, on the files GitHub Pages will serve, so a
 * defect stops the build here and never reaches a search console. It is its own step because Docusaurus starts every
 * plugin's `postBuild` without waiting for the others.
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const SITE = 'https://netcage-docs.aoneahsan.com';
const APP = 'https://netcage.aoneahsan.com';
const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.aoneahsan.netcage';
/** The search page has no words of its own, so it stays out of the index, as does the 404. */
const NOT_INDEXED = new Set(['404.html', 'search/index.html']);
/** The largest share of a comparison's or licence page's six-word runs that may also be on one other page. */
const OVERLAP_CEILING = 0.2;
/** Vendored names and ids a public build must never carry. */
const PRIVATE = /\/home\/|01-code|production-projects|ahsan-notebook|projects-finalization-record|click-dummy/;

interface Product {readonly id: string; readonly url: string; readonly mainOrder: number | null}
interface Question {readonly name: string; readonly acceptedAnswer: {readonly text: string}}
interface Node {
  readonly '@type'?: string; readonly '@id'?: string; readonly sameAs?: string[]; readonly softwareVersion?: string;
  readonly offers?: {price: number; name: string}[]; readonly mainEntity?: Question[]; readonly '@graph'?: Node[];
}

const ENTITIES: Record<string, string> = {'&#x27;': "'", '&#39;': "'", '&quot;': '"', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&nbsp;': ' ', '\u200b': ''};
const decode = (text: string): string => text.replace(/&(?:#x27|#39|quot|amp|lt|gt|nbsp);|\u200b/g, (entity) => ENTITIES[entity] ?? entity);

/** What a reader sees in a piece of HTML: no scripts, icons, tags or runs of space. */
export const visibleText = (html: string): string =>
  decode(html.replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, ' ').replace(/<\/(?:p|li|h\d|td|th|div)>/g, ' ').replace(/<[^>]+>/g, ''))
    .replace(/\s+/g, ' ').trim();
const mainOf = (html: string): string => /<main[\s>][\s\S]*<\/main>/.exec(html)?.[0] ?? '';
const articleText = (html: string): string => visibleText(/<article[\s>][\s\S]*?<\/article>/.exec(html)?.[0] ?? mainOf(html));
const isRedirect = (html: string): boolean => /http-equiv=["']?refresh/i.test(html);
const served = (route: string): string => `${route.replace(/^\//, '')}index.html`;
const attribute = (tag: string, name: string): string => new RegExp(`\\s${name}=(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`).exec(tag)?.slice(1).find((v) => v !== undefined) ?? '';

/** Every `<a>` in a piece of HTML. */
const anchors = (html: string): {href: string; rel: string}[] =>
  [...html.matchAll(/<a\s[^>]*>/g)].map(([tag]) => ({href: decode(attribute(tag, 'href')), rel: attribute(tag, 'rel')}));

function jsonLd(html: string): Node[] | null {
  try {
    return [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
      .map(([, json = '']) => JSON.parse(json) as Node).flatMap((node) => node['@graph'] ?? [node]);
  } catch {
    return null;
  }
}

function headProblems(html: string, file: string): string[] {
  const problems: string[] = [];
  const titles = [...html.matchAll(/<title[^>]*>([^<]*)<\/title>/g)];
  if (titles.length !== 1) problems.push(`${titles.length} titles`);
  const title = decode(titles[0]?.[1] ?? '');
  if (title.length > 70) problems.push(`the title has ${title.length} characters, over 70`);
  const descriptions = [...html.matchAll(/<meta[^>]+name=["']?description["'\s][^>]*>/g)];
  if (descriptions.length !== 1) problems.push(`${descriptions.length} meta descriptions`);
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']?canonical["'\s][^>]*>/g)].map(([tag]) => attribute(tag, 'href'));
  const own = `${SITE}/${file.replace(/index\.html$/, '')}`;
  if (canonicals.length !== 1 || canonicals[0] !== own) problems.push(`canonical is ${canonicals.join(', ') || 'missing'}, not ${own}`);
  if (/<meta[^>]+name=["']?(?:robots|googlebot)["'\s][^>]*noindex/i.test(html)) problems.push('noindex on a public page');
  return problems;
}

function graphProblems(html: string, version: string): string[] {
  const nodes = jsonLd(html);
  if (nodes === null) return ['a JSON-LD block does not parse'];
  const problems: string[] = [];
  const byId = (id: string): Node | undefined => nodes.find((node) => node['@id'] === id && node['@type'] !== undefined);
  for (const id of ['https://aoneahsan.com/#person', 'https://zaions.com/#organization', `${APP}/#software`]) {
    if ((byId(id)?.sameAs?.length ?? 0) < 2) problems.push(`no node ${id} with sameAs`);
  }
  if (!byId(`${SITE}/#website`)) problems.push('no WebSite node');
  const app = byId(`${APP}/#software`);
  if (app?.offers?.map((offer) => `${offer.name} ${offer.price}`).join() !== 'Free 0,Plus 9.99,Family 8.99') problems.push('the app node does not carry the three plans');
  if (app?.softwareVersion !== version) problems.push(`the app node says version ${app?.softwareVersion}, the changelog ${version}`);
  const faqs = nodes.filter((node) => node['@type'] === 'FAQPage');
  if (faqs.length > 1) problems.push('more than one FAQPage');
  const text = visibleText(mainOf(html));
  for (const question of faqs.flatMap((faq) => faq.mainEntity ?? [])) {
    for (const words of [question.name, question.acceptedAnswer.text]) {
      if (!text.includes(words.replace(/\s+/g, ' '))) problems.push(`FAQPage text a reader cannot see: “${words.slice(0, 60)}”`);
    }
  }
  return problems;
}

function bandProblems(html: string, file: string, products: readonly Product[]): string[] {
  const featured = products.filter((product) => product.mainOrder !== null);
  const onList = file === 'ecosystem/index.html';
  const band = /<section[^>]+data-showcase="?more-from-zaions[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
  const problems: string[] = [];
  if (onList && band) problems.push('the band repeats the list');
  if (!onList && html.indexOf(band) > html.search(/<footer class="?[^>]*theme-layout-footer/)) problems.push('the band is after the footer');
  const links = anchors(onList ? mainOf(html) : band);
  const want = (onList ? products : featured).map((product) => product.url);
  const got = links.map((link) => link.href).filter((href) => want.includes(href));
  if (got.join() !== want.join()) problems.push(`More from Zaions links ${got.length} products, not the ${want.length} of the roster in its order`);
  if (links.some((link) => /nofollow|ugc|sponsored/.test(link.rel))) problems.push('a Zaions product link is not followed');
  if (links.some((link) => link.href.startsWith(APP))) problems.push('More from Zaions lists NetCage');
  if (!anchors(html).some((link) => link.href === PROJECT_PAGE && !link.rel.includes('nofollow'))) problems.push('no followed link to the project page');
  return problems;
}

function homeProblems(html: string, version: string): string[] {
  const main = mainOf(html);
  const problems: string[] = [];
  const words = articleText(html).split(' ').length;
  if (words < 500) problems.push(`${words} words, under 500`);
  for (const heading of ['Start here', 'Popular guides']) if (!new RegExp(`<h2[^>]*>${heading}`).test(main)) problems.push(`no “${heading}”`);
  const questions = jsonLd(html)?.find((node) => node['@type'] === 'FAQPage')?.mainEntity?.length ?? 0;
  if (questions < 4 || questions > 6) problems.push(`${questions} questions, not 4 to 6`);
  if (!visibleText(main).includes(`NetCage ${version}`)) problems.push(`does not name the current version, ${version}`);
  if (!/<time datetime="?\d{4}-\d{2}-\d{2}/i.test(main)) problems.push('no visible date');
  const hrefs = anchors(main).map((link) => link.href.replace(/\/$/, ''));
  for (const href of [APP, `${APP}/pricing`, `${APP}/download`]) if (!hrefs.includes(href)) problems.push(`no link to ${href}`);
  if (!/yandex-verification["']?[^>]+bfb02722189028cf/.test(html)) problems.push('no Yandex ownership tag');
  return problems;
}

const runs = (text: string): Set<string> => {
  const words = text.toLowerCase().match(/[\p{L}\p{N}’']+/gu) ?? [];
  return new Set(words.slice(5).map((_, index) => words.slice(index, index + 6).join(' ')));
};

/** Comparison and licence pages that say what another page already says. */
function overlapProblems(pages: ReadonlyMap<string, string>): string[] {
  const sets = [...pages].map(([file, html]) => [file, runs(articleText(html))] as const);
  return sets.filter(([file]) => /^(?:compare|white-label)\//.test(file)).flatMap(([file, mine]) =>
    sets.flatMap(([other, theirs]) => {
      if (other === file || mine.size === 0) return [];
      const share = [...mine].filter((run) => theirs.has(run)).length / mine.size;
      return share > OVERLAP_CEILING ? [`${file}: ${Math.round(share * 100)}% of its text is also on ${other}`] : [];
    }));
}

function repeated(pages: ReadonlyMap<string, string>, label: string, read: (html: string) => string): string[] {
  const seen = new Map<string, string>();
  return [...pages].flatMap(([file, html]) => {
    const value = read(html);
    const first = seen.get(value);
    seen.set(value, first ?? file);
    return first === undefined ? [] : [`${file}: the same ${label} as ${first}`];
  });
}

function sitemapProblems(xml: string, all: ReadonlyMap<string, string>, pages: ReadonlyMap<string, string>): string[] {
  const inbound = new Map<string, Set<string>>();
  for (const [file, html] of pages) {
    // `/sitemap/` links everything, which says nothing about where a page belongs.
    if (file === 'sitemap/index.html') continue;
    for (const {href} of anchors(mainOf(html))) {
      const to = href.replace(SITE, '').replace(/[?#].*$/, '');
      if (to.startsWith('/') && served(to) !== file) inbound.set(to, (inbound.get(to) ?? new Set<string>()).add(file));
    }
  }
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, loc = '']) => loc);
  const problems = [...pages.keys()].filter((file) => !locs.includes(`${SITE}/${file.replace(/index\.html$/, '')}`)).map((file) => `${file}: not in sitemap.xml`);
  if ((xml.match(/<lastmod>/g) ?? []).length !== locs.length) problems.push('sitemap.xml: an address without a lastmod');
  for (const loc of locs) {
    const route = loc.replace(SITE, '');
    const html = all.get(served(route));
    if (!loc.startsWith(`${SITE}/`) || !loc.endsWith('/') || html === undefined || isRedirect(html)) problems.push(`sitemap.xml: ${loc} does not answer with a page`);
    else if (route !== '/' && (inbound.get(route)?.size ?? 0) < 2) problems.push(`sitemap.xml: ${loc} is linked from the text of fewer than 2 pages`);
  }
  return problems;
}

/** What the contract reads: every built file that matters, by its path in the output. */
export interface Site {
  readonly html: ReadonlyMap<string, string>;
  readonly sitemap: string;
  readonly feed: string;
  readonly llms: string;
  readonly version: string;
  readonly products: readonly Product[];
  readonly removed: Readonly<Record<string, string>>;
}

/** Every problem in the built site; empty when it passes. */
export function siteProblems(site: Site): string[] {
  const problems: string[] = [];
  const pages = new Map([...site.html].filter(([file, html]) => !NOT_INDEXED.has(file) && !isRedirect(html)));
  for (const [file, html] of pages) {
    const found = [...headProblems(html, file), ...graphProblems(html, site.version), ...bandProblems(html, file, site.products)];
    if (file === 'index.html') found.push(...homeProblems(html, site.version));
    if (/<(?:noscript|template)\b|<(?!svg)[a-z]+[^>]*\shidden(?:[\s=>])/.test(mainOf(html).replace(/=("|')[\s\S]*?\1/g, '=x'))) found.push('words hidden from readers');
    problems.push(...found.map((problem) => `${file}: ${problem}`));
  }
  problems.push(...repeated(pages, 'title', (html) => /<title[^>]*>([^<]*)/.exec(html)?.[1] ?? ''));
  problems.push(...repeated(pages, 'description', (html) => attribute(/<meta[^>]+name=["']?description["'\s][^>]*>/.exec(html)?.[0] ?? '', 'content')));
  problems.push(...overlapProblems(pages), ...sitemapProblems(site.sitemap, site.html, pages));
  for (const [from, to] of Object.entries(site.removed)) {
    const stub = site.html.get(served(from)) ?? '';
    if (!isRedirect(stub) || !stub.includes(`url=${to}"`)) problems.push(`${from} does not forward to ${to}`);
    if (!pages.has(served(to))) problems.push(`${from} forwards to ${to}, which is not a page`);
  }
  for (const file of site.html.keys()) if (file.startsWith('tags/') && !isRedirect(site.html.get(file) ?? '')) problems.push(`${file}: a tag page is back`);
  for (const [name, text] of [['feed.xml', site.feed], ['llms.txt', site.llms]] as const) {
    for (const [address] of text.matchAll(/https:\/\/netcage-docs\.aoneahsan\.com[^\s<>")#]*/g)) {
      if (!/\.\w+$/.test(address.replace(SITE, '')) && !pages.has(served(address.replace(SITE, '')))) problems.push(`${name}: ${address} is not a page's own address`);
    }
  }
  for (const [file, text] of [...site.html, ['feed.xml', site.feed], ['llms.txt', site.llms]] as const) if (PRIVATE.test(text)) problems.push(`${file}: a private path or name`);
  return problems;
}

/** Reads the built output and the two source files it is held to. */
export function readSite(root: string): Site {
  const build = path.join(root, 'build');
  const read = (file: string): string => (existsSync(file) ? readFileSync(file, 'utf8') : '');
  const files = readdirSync(build, {recursive: true, encoding: 'utf8'}).map((file) => file.split(path.sep).join('/')).filter((file) => file.endsWith('.html'));
  return {
    html: new Map(files.map((file) => [file, read(path.join(build, file))])),
    sitemap: read(path.join(build, 'sitemap.xml')),
    feed: read(path.join(build, 'feed.xml')),
    llms: read(path.join(build, 'llms.txt')),
    version: /^## (\d+\.\d+\.\d+) — \d{4}/m.exec(read(path.join(root, 'docs/changelog.md')))?.[1] ?? '',
    products: (JSON.parse(read(path.join(root, 'src/data/ecosystem.json'))) as {products: Product[]}).products,
    removed: JSON.parse(read(path.join(root, 'plugins/removed-paths/removed-paths.json'))) as Record<string, string>,
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const site = readSite(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
  const problems = siteProblems(site);
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${problems.slice(0, 80).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write(`seo-contract: ${site.html.size} files pass\n`);
}
