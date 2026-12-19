const fs = require('node:fs');
const path = require('node:path');
const REMOVED = require('./removed-paths.json');

/**
 * Forwards addresses this site used to serve to the page that answers them now.
 *
 * Until 2026-12-20 every front-matter tag had its own page: a title and a list of links, with nothing
 * to read. Search engines crawled them and declined to index them. GitHub Pages cannot send a 301 of
 * our choosing, so each old address is a small page that names its replacement as canonical, refreshes
 * to it at once and links it for a reader whose browser does not.
 *
 * Synchronous on purpose: Docusaurus starts every plugin's `postBuild` in order without waiting, and
 * `security-meta`, listed after this one, has to find these files finished.
 */
module.exports = function removedPathsPlugin() {
  return {
    name: 'removed-paths',
    async postBuild({outDir, siteConfig}) {
      for (const [from, to] of Object.entries(REMOVED)) {
        const dir = path.join(outDir, from);
        const url = `${siteConfig.url}${to}`;
        fs.mkdirSync(dir, {recursive: true});
        fs.writeFileSync(
          path.join(dir, 'index.html'),
          `<!doctype html>\n<html lang="en-GB"><head><meta charset="utf-8"><title>This page has moved</title>` +
            `<link rel="canonical" href="${url}"><meta http-equiv="refresh" content="0; url=${to}"></head>` +
            `<body><p>This page has moved to <a href="${to}">${url}</a>.</p></body></html>\n`,
          'utf8',
        );
      }
    },
  };
};
