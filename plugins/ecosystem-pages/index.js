const fs = require('node:fs');
const path = require('node:path');

/**
 * `/ecosystem/<id>/`: one page for each other Zaions product.
 *
 * The words are `ecosystem-pages.json` in `src/words/<locale>/`, written for these docs only: `<id>.title`,
 * `<id>.intro`, then `<id>.1.heading` and `<id>.1.body` for each part. The name, links and logo stay in
 * `src/data/ecosystem.json`. A product without words, or words without a product, stops the build, so the list and
 * its pages cannot drift apart.
 */
module.exports = function ecosystemPagesPlugin({siteDir, baseUrl, generatedFilesDir, i18n}) {
  const file = path.join(siteDir, 'src/words', i18n.currentLocale, 'ecosystem-pages.json');
  const roster = path.join(siteDir, 'src/data/ecosystem.json');
  return {
    name: 'ecosystem-pages',
    getPathsToWatch: () => [file, roster],
    async loadContent() {
      const ids = JSON.parse(fs.readFileSync(roster, 'utf8')).products.map((product) => product.id);
      const words = JSON.parse(fs.readFileSync(file, 'utf8'));
      const missing = ids.filter((id) => !words[`${id}.title`] || !words[`${id}.intro`] || !words[`${id}.1.body`]);
      const extra = Object.keys(words).filter((key) => !ids.includes(key.split('.')[0]));
      if (missing.length > 0 || extra.length > 0) {
        throw new Error(`ecosystem-pages: no words for [${missing.join(', ')}]; words with no product [${extra.join(', ')}].`);
      }
      return ids.map((id) => {
        const sections = [];
        for (let part = 1; words[`${id}.${part}.heading`]; part += 1) {
          sections.push({heading: words[`${id}.${part}.heading`], body: words[`${id}.${part}.body`]});
        }
        return {id, title: words[`${id}.title`], intro: words[`${id}.intro`], sections};
      });
    },
    async contentLoaded({content, actions}) {
      for (const page of content) {
        const data = await actions.createData(`${page.id}.json`, JSON.stringify(page));
        // By alias: the route registry ships to the browser, and the file's own path names this machine's folders.
        const words = `@generated/${path.relative(generatedFilesDir, data).split(path.sep).join('/')}`;
        actions.addRoute({
          path: `${baseUrl}ecosystem/${page.id}/`,
          component: '@site/src/components/EcosystemProduct/index.tsx',
          modules: {page: words},
          exact: true,
        });
      }
    },
  };
};
