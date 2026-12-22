import type * as Preset from '@docusaurus/preset-classic';
import type {Config} from '@docusaurus/types';
import {themes as prismThemes} from 'prism-react-renderer';
import lazyHighlighter from './plugins/lazy-highlighter';
import reactApart from './plugins/react-apart';
import ecosystem from './src/data/ecosystem.json';
import {APPS_LASTMOD, OTHER_PLATFORMS} from './src/data/platforms';
import {ABOUT_LASTMOD} from './src/data/about';
import {PROJECT_PAGE_URL, publisherGraph, SITE_URL} from './src/data/publisher';
import {ENGLISH, inReadersLanguage, LOCALE_META, localPath} from './src/i18n/locales';
import {currentLocale, nodeWords, writtenIn} from './src/i18n/node-words';
import languages from './plugins/languages';

/**
 * The language this process builds. Every language has a process of its own (`plugins/build-locales.mts`): the search
 * plugin sets its word splitting up once per process, so a second language in the same one would be indexed as English.
 */
const LOCALE = currentLocale();
const IN_ENGLISH = LOCALE === ENGLISH;
const WRITTEN = writtenIn(__dirname);
const say = nodeWords(__dirname, LOCALE);
/** A NetCage website page, in the language being built. */
const appLink = (href: string): string => inReadersLanguage(href, LOCALE);

/** Each month of the "Last updated" line as this language writes it, `{day} Dec {year}`: `src/theme/LastUpdated` fills it. */
const SHORT_DATE = new Intl.DateTimeFormat(LOCALE, {
  calendar: 'gregory',
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
const shortDates = Array.from({length: 12}, (_, month) =>
  SHORT_DATE.formatToParts(Date.UTC(2026, month, 1))
    .map(({type, value}) => (type === 'day' || type === 'year' ? `{${type}}` : value))
    .join(''),
);

/**
 * The one product description, taken from the approved overview copy (`docs/index.md`). The
 * JSON-LD and the site-wide default meta description both read it, so an answer engine never sees
 * two different claims about what NetCage does (SA-NETCAGE-006, 2026-11-06).
 */
const PRODUCT_DESCRIPTION = say('site.description');

/**
 * Files under `docs/` that are not pages. docs/PACKAGES.md is the fleet's fixed-path dependency record;
 * this repo is public, so it stays out of the site. The docs plugin's `exclude` replaces its defaults,
 * restated here, and the site-index plugin reads the same list so /sitemap and the built pages agree.
 */
const DOCS_EXCLUDE = [
  '**/_*.{js,jsx,ts,tsx,md,mdx}',
  '**/_*/**',
  '**/*.test.{js,jsx,ts,tsx}',
  '**/__tests__/**',
  'PACKAGES.md',
  'search-consoles/**',
];

/**
 * NetCage documentation site.
 *
 * Deployed to GitHub Pages on the custom domain in `static/CNAME`. The domain is derived from the
 * product's own domain, `netcage.aoneahsan.com`, by the fleet rule for a subdomain project:
 * `<sub>-docs.<base>.<tld>`. Both hosts are live; the product site moved to Cloudflare Pages on
 * 2026-11-06.
 *
 * There is no Firebase here and there must never be: a docs site is not a Firebase app.
 */

/**
 * Analytics is optional and env-gated. No identifier in the environment means that destination is
 * simply not loaded — the site builds and behaves identically, which is the state it shipped in
 * until 2026-09-05.
 *
 * 🔴 All three come from the build environment, never from source: this repository is public. The
 * hand deploy exports them with `gh variable get <NAME>` for that one build (repository variables;
 * there is no GitHub Actions workflow). They are public identifiers by design (readable in any page that loads
 * them), but a value in source is a value nobody can rotate without a commit.
 *
 * All three reach the browser as `customFields`, read by `src/clientModules/telemetry.ts`.
 */
const googleAnalyticsId = process.env.GOOGLE_ANALYTICS_ID ?? '';
const amplitudeApiKey = process.env.AMPLITUDE_API_KEY ?? '';
const clarityProjectId = process.env.CLARITY_PROJECT_ID ?? '';

const config: Config = {
  title: 'NetCage',
  // The approved overview's own first sentence; "any app" overclaimed (product audit F-DISC-004).
  tagline: say('site.tagline'),
  favicon: 'img/logo.png',

  future: {
    v4: true,
    faster: true,
  },

  url: SITE_URL,
  baseUrl: '/',

  organizationName: 'aoneahsan',
  projectName: 'netcage-docs',
  // GitHub Pages serves `x/index.html` at `/x/` and 301s `/x` to it. With `false` the slashed form of every
  // address was a 404, and other sites do link it.
  trailingSlash: true,

  // The build IS the link checker. A page that links to something that does not exist is a defect,
  // not a warning to scroll past.
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  onDuplicateRoutes: 'throw',
  markdown: {
    // Tags stay in the front matter, where `/sitemap/` reads them, but never reach the docs plugin: it would
    // write a page per tag that holds nothing but links. `plugins/removed-paths` forwards the old addresses.
    parseFrontMatter: async (params) => {
      const parsed = await params.defaultParseFrontMatter(params);
      delete parsed.frontMatter.tags;
      return parsed;
    },
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  i18n: {
    // 🔴 `en-GB`, not `en`: the reason is in `src/i18n/locales.ts`, the one list of languages.
    defaultLocale: ENGLISH,
    locales: WRITTEN,
    localeConfigs: Object.fromEntries(
      WRITTEN.map((locale) => [
        locale,
        {
          label: LOCALE_META[locale].label,
          direction: LOCALE_META[locale].dir,
          htmlLang: locale,
          // Stated, because a build of one language alone would otherwise write to the root, over English.
          baseUrl: localPath(locale, '/'),
        },
      ]),
    ),
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: '/',
          exclude: DOCS_EXCLUDE,
          editUrl: 'https://github.com/aoneahsan/netcage-docs/tree/main/',
          editLocalizedFiles: true,
          showLastUpdateTime: true,
        },
        // No blog: this is product documentation. Release notes live on the Changelog page.
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
        // One sitemap.xml for the site: the English build lists every page in every language.
        sitemap: IN_ENGLISH && {
          lastmod: 'date',
          // No changefreq or priority: Google ignores both, and one value on every URL carries no
          // information (SA-NETCAGE-007). `null` drops the elements from sitemap.xml.
          changefreq: null,
          priority: null,
          // Only real pages: the search page has no words of its own.
          ignorePatterns: ['/search', '/search/'],
          // `/feed` and `/sitemap` are plugin pages with no file history, so the default leaves them
          // undated. Each takes the date of what its words come from: the feed is built from the
          // changelog alone, and the sitemap page from every page's title, description and tags.
          createSitemapItems: async ({defaultCreateSitemapItems, ...params}) => {
            const items = await defaultCreateSitemapItems(params);
            const routeOf = (url: string) => new URL(url).pathname.replace(/\/$/, '');
            const changelog = items.find((item) => routeOf(item.url) === '/changelog')?.lastmod;
            const newestPage =
              items
                .map((item) => item.lastmod)
                .filter((date): date is string => typeof date === 'string')
                .sort()
                .at(-1) ?? null;
            const dated = items.map((item) => {
              if (item.lastmod) return item;
              if (routeOf(item.url) === '/feed') return {...item, lastmod: changelog ?? null};
              if (routeOf(item.url) === '/sitemap') return {...item, lastmod: newestPage};
              // `/apps` lists the released surfaces; it changes when their proof date does.
              if (routeOf(item.url) === '/apps') return {...item, lastmod: APPS_LASTMOD};
              // `/ecosystem` changes when its product list does.
              if (routeOf(item.url) === '/ecosystem') return {...item, lastmod: ecosystem.vendoredOn};
              // A product's page changes when it is read against that product's site again.
              if (routeOf(item.url).startsWith('/ecosystem/')) return {...item, lastmod: ecosystem.pagesCheckedOn};
              // `/about-developer` changes when its words or its dated history do.
              if (routeOf(item.url) === '/about-developer') return {...item, lastmod: ABOUT_LASTMOD};
              return item;
            });
            return dated.flatMap((item) => {
              const path = new URL(item.url).pathname;
              const links = WRITTEN.map((locale) => ({lang: locale as string, url: `${SITE_URL}${localPath(locale, path)}`}));
              return links.map(({url}) => ({...item, url, links: [...links, {lang: 'x-default', url: item.url}]}));
            });
          },
        },
      } satisfies Preset.Options,
    ],
  ],

  // Read by src/clientModules/telemetry.ts in the browser. Build-time values only.
  customFields: {googleAnalyticsId, amplitudeApiKey, clarityProjectId, shortDates},

  clientModules: ['./src/clientModules/telemetry.ts', './src/clientModules/quietPrefetch.ts'],

  plugins: [
    // The words and the script fonts of the language being built.
    languages,
    // Supplies the browsable /sitemap page and the RSS /feed.xml - the two fleet surfaces
    // Docusaurus does not generate here, since this site deliberately has no blog. It skips the
    // same files the docs plugin does, so /sitemap never lists a page that was not built.
    ['./plugins/site-index', {exclude: DOCS_EXCLUDE}],
    // One page for each other Zaions product, from words written for these docs.
    './plugins/ecosystem-pages',
    // Before security-meta, so the pages it writes get a policy too.
    IN_ENGLISH && './plugins/removed-paths',
    // The code highlighter loads with a page's first code block, not on every page.
    lazyHighlighter,
    reactApart,
    // GitHub Pages sends no headers of our choosing, so each built page carries its own
    // Content-Security-Policy <meta>, with its inline scripts hashed after the build.
    './plugins/security-meta',
    [
      // Named by package, never require.resolve(): the config ships to the browser, and a resolved path would
      // publish this machine's folders (the security-meta plugin fails the build if it does).
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        // Stated rather than inferred from the site locale: the plugin finds a word splitter by language, and
        // `en-GB`, `zh-Hans` and `pt-BR` are not names it knows.
        language: [...LOCALE_META[LOCALE].search],
        indexBlog: false,
        docsRouteBasePath: '/',
        // 🔴 Stays false. Highlighting put every search term into the opened page's URL as
        // `?_highlight=`, where analytics and session recordings read it. The ejected SearchBar and
        // SearchPage in src/theme keep the query out of URLs altogether and no longer read this
        // option, so turning it back on would only bundle mark.js (2026-11-08).
        highlightSearchTermsOnTargetPage: false,
      },
    ],
  ],

  // Who publishes these docs and what NetCage is, on every page: `src/data/publisher.ts`.
  headTags: [
    /*
     * 🔴 Keep the github.io copy out of search results.
     *
     * The site is built for `netcage-docs.aoneahsan.com`, so `baseUrl` is '/' — which means the copy
     * GitHub also serves at `aoneahsan.github.io/netcage-docs/` loads its HTML but 404s every asset,
     * while its canonical and og:url point at the custom domain. An unstyled duplicate with a
     * canonical to a different host is the worst of both readings.
     *
     * 🔴 WHAT THIS DOES AND DOES NOT COVER, precisely — because a partial mitigation described as a
     * fix is worse than none:
     *   ✅ Googlebot renders JavaScript, so it sees the noindex. That is the highest-volume crawler
     *      and the one that would otherwise index the duplicate.
     *   ❌ GPTBot, ClaudeBot, PerplexityBot and CCBot run NO JavaScript. They do not see this at all.
     *   ❌ A robots.txt cannot help either: crawlers read it only at the ORIGIN root, and
     *      `aoneahsan.github.io/robots.txt` is not ours — it 404s.
     *
     * 🔴 UPDATE, same day, measured after deploying: registering the Pages custom domain
     * (`gh api -X PUT .../pages -f cname=...`) made GitHub start 301-ing the github.io path to
     * `netcage-docs.aoneahsan.com` IMMEDIATELY — it did not wait for the DNS CNAME, which is what
     * the first version of this comment assumed. So the redirect, not this script, is what actually
     * closes the exposure, and it closes it for the AI crawlers too.
     *
     * This guard therefore stays as defence in depth rather than as the mitigation: it costs nothing
     * and it is what would cover a future host that serves the build without that redirect (a
     * preview deploy, a mirror, a reverted Pages setting).
     *
     * ⚠️ The redirect has a cost worth stating: its target does not resolve yet, so the docs site is
     * unreachable at every address until the CNAME exists. Nothing user-facing regressed — the app
     * and all three repos only ever linked to the custom domain — but it does make that one DNS
     * record the thing standing between offline and live. Tracked in the app repo's task record.
     */
    {
      tagName: 'script',
      innerHTML: `(function () {
        if (location.hostname !== 'netcage-docs.aoneahsan.com' && location.hostname !== 'localhost') {
          var meta = document.createElement('meta');
          meta.name = 'robots';
          meta.content = 'noindex, nofollow';
          document.head.appendChild(meta);
        }
      })();`,
      attributes: {},
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify(publisherGraph(PRODUCT_DESCRIPTION, WRITTEN)),
    },
    // The release feed, so a reader pointed at any page can find it (the `site-index` plugin writes it).
    {
      tagName: 'link',
      attributes: {rel: 'alternate', type: 'application/rss+xml', title: 'NetCage releases', href: '/feed.xml'},
    },
  ],

  themeConfig: {
    image: 'img/netcage-social-card.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    metadata: [
      { name: 'yandex-verification', content: 'bfb02722189028cf' },
      {
        name: 'description',
        content: PRODUCT_DESCRIPTION,
      },
      // Both were absent from every page. `og:type` is what makes a share card render as an
      // article rather than falling back to a bare link, and `og:site_name` is what puts the
      // product's name on it.
      // GitHub Pages sends no Referrer-Policy header; the meta form is what this host allows
      // (product audit F-SEC-005).
      {name: 'referrer', content: 'strict-origin-when-cross-origin'},
      {property: 'og:type', content: 'website'},
      {property: 'og:image:alt', content: `${say('site.name')}. ${say('apps.docs.text')}`},
      // The facts file's site name for a docs site (`seo/project.seo.json`), so answer engines join it to NetCage.
      {property: 'og:site_name', content: 'NetCage Docs'},
    ],
    navbar: {
      title: 'NetCage',
      logo: {
        alt: 'NetCage',
        src: 'img/logo.svg',
        // The navbar draws it at 32 px; the size stops the bar shifting while the file loads.
        width: 32,
        height: 32,
      },
      items: [
        {type: 'docSidebar', sidebarId: 'docsSidebar', position: 'left', label: say('nav.docs')},
        {to: '/changelog', label: say('nav.changelog'), position: 'left'},
        {
          type: 'dropdown',
          label: say('nav.get'),
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: say(`surface.${platform.id}`), href: appLink(platform.href)})),
            {label: say('nav.allApps'), to: '/apps'},
          ],
        },
        {
          href: 'https://github.com/aoneahsan/netcage-docs',
          label: say('nav.github'),
          position: 'right',
        },
        {type: 'custom-language', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: say('nav.get'),
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: say(`surface.${platform.id}`), href: appLink(platform.href)})),
            {label: say('nav.allApps'), to: '/apps'},
          ],
        },
        {
          title: say('foot.docs'),
          items: [
            {label: say('foot.overview'), to: '/'},
            {label: say('foot.how'), to: '/how-it-works'},
            {label: say('foot.privacy'), to: '/privacy'},
            {label: say('foot.limits'), to: '/limitations'},
            {label: say('foot.compare'), to: '/compare'},
            {label: say('foot.whiteLabel'), to: '/white-label'},
          ],
        },
        {
          title: 'NetCage',
          items: [
            {label: say('nav.changelog'), to: '/changelog'},
            {label: say('foot.faq'), to: '/faq'},
            {label: say('foot.plans'), href: appLink('https://netcage.aoneahsan.com/pricing')},
          ],
        },
        {
          title: say('foot.more'),
          items: [
            {label: say('foot.zaions'), to: '/ecosystem/'},
            {label: say('foot.about'), to: '/about-developer/'},
            {label: say('foot.project'), href: PROJECT_PAGE_URL},
            {label: 'aoneahsan.com', href: 'https://aoneahsan.com'},
            {label: say('nav.github'), href: 'https://github.com/aoneahsan/netcage-docs'},
            {label: say('foot.agents'), to: '/for-agents'},
          ],
        },
        {
          // The fleet standard: all four discovery surfaces, reachable from every page.
          title: say('foot.index'),
          items: [
            {label: say('foot.sitemap'), to: '/sitemap'},
            {label: 'sitemap.xml', href: 'https://netcage-docs.aoneahsan.com/sitemap.xml'},
            {label: say('foot.feed'), to: '/feed'},
            {label: 'feed.xml', href: 'https://netcage-docs.aoneahsan.com/feed.xml'},
          ],
        },
      ],
      // The credit names the team; the copyright belongs to the product (about-developer standard).
      copyright: say('foot.credit', {year: new Date().getFullYear()}),
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
