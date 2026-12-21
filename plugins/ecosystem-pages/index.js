const fs = require('node:fs');
const path = require('node:path');

/**
 * `/ecosystem/<id>/`: one page for each other Zaions product.
 *
 * The words are `src/content/ecosystem/<id>.json`, written for these docs only; the name, links and logo stay in
 * `src/data/ecosystem.json`. A product without words, or words without a product, stops the build, so the list and
 * its pages cannot drift apart.
 */
module.exports = function ecosystemPagesPlugin({siteDir, baseUrl, generatedFilesDir}) {
  const wordsDir = path.join(siteDir, 'src/content/ecosystem');
  const roster = path.join(siteDir, 'src/data/ecosystem.json');
  return {
    name: 'ecosystem-pages',
    getPathsToWatch: () => [`${wordsDir}/*.json`, roster],
    async loadContent() {
      const ids = JSON.parse(fs.readFileSync(roster, 'utf8')).products.map((product) => product.id);
      const written = fs.readdirSync(wordsDir).map((file) => path.basename(file, '.json'));
      const missing = ids.filter((id) => !written.includes(id));
      const extra = written.filter((id) => !ids.includes(id));
      if (missing.length > 0 || extra.length > 0) {
        throw new Error(`ecosystem-pages: no words for [${missing.join(', ')}]; words with no product [${extra.join(', ')}].`);
      }
      return ids.map((id) => ({id, ...JSON.parse(fs.readFileSync(path.join(wordsDir, `${id}.json`), 'utf8'))}));
    },
    async contentLoaded({content, actions}) {
      for (const page of content) {
        const file = await actions.createData(`${page.id}.json`, JSON.stringify(page));
        // By alias: the route registry ships to the browser, and the file's own path names this machine's folders.
        const words = `@generated/${path.relative(generatedFilesDir, file).split(path.sep).join('/')}`;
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
