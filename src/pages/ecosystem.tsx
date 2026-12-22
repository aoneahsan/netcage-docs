import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {ECOSYSTEM_PRODUCTS, type EcosystemProduct} from '@site/src/data/ecosystem';
import {SITE_URL} from '@site/src/data/publisher';
import {localPath, type Locale} from '@site/src/i18n/locales';
import {fill, useLocale} from '@site/src/i18n/words';
import W from '@words/ecosystem.json';
import styles from './ecosystem.module.css';

const VIEWS = ['grid', 'list', 'table'] as const;
type View = (typeof VIEWS)[number];

/** Each product as schema.org sees it. A developer's own site is a website about a person, not an app. */
const schemaItem = (product: EcosystemProduct): object =>
  product.id === 'aoneahsan-portfolio'
    ? {'@type': 'WebSite', name: product.visitName, url: product.url, about: {'@id': 'https://aoneahsan.com/#person'}}
    : {'@type': 'SoftwareApplication', name: product.name, url: product.url, description: product.line, creator: {'@id': 'https://aoneahsan.com/#person'}};

const listOf = (locale: Locale): object => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: W['eco.title'],
  url: `${SITE_URL}${localPath(locale, '/ecosystem/')}`,
  inLanguage: locale,
  publisher: {'@id': 'https://zaions.com/#organization'},
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: ECOSYSTEM_PRODUCTS.map((product, index) => ({'@type': 'ListItem', position: index + 1, item: schemaItem(product)})),
  },
});

function Links({product}: {readonly product: EcosystemProduct}): ReactNode {
  return (
    <span className={styles.links}>
      <Link to={`/ecosystem/${product.id}/`} aria-label={fill(W['eco.detailsOf'], {name: product.name})}>{W['eco.details']}</Link>
      <OwnLink href={product.url}>{fill(W['eco.visit'], {name: product.visitName})}</OwnLink>
      {product.docsUrl === null ? null : <OwnLink href={product.docsUrl}>{fill(W['eco.docs'], {name: product.visitName})}</OwnLink>}
    </span>
  );
}

function ProductTable(): ReactNode {
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label={W['list.region']}>
      <table>
        <thead>
          <tr><th scope="col">{W['list.product']}</th><th scope="col">{W['list.kind']}</th><th scope="col">{W['list.who']}</th><th scope="col">{W['list.links']}</th></tr>
        </thead>
        <tbody>
          {ECOSYSTEM_PRODUCTS.map((product) => (
            <tr key={product.id}>
              <th scope="row">{product.name}</th><td>{product.kind}</td><td>{product.line}</td><td><Links product={product} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** `/ecosystem/`: every other Zaions product, as a grid, a list or a table named in the address. */
export default function Ecosystem(): ReactNode {
  const history = useHistory();
  const {pathname, search} = useLocation();
  const isBrowser = useIsBrowser();
  const locale = useLocale();
  const asked = isBrowser ? new URLSearchParams(search).get('view') : null;
  const view: View = VIEWS.find((id) => id === asked) ?? 'grid';
  return (
    <Layout
      title={W['list.head.title']}
      description={W['list.head.description']}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(listOf(locale))}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">{W['eco.title']}</Heading>
        <p className={styles.lead}>{fill(W['list.lead'], {count: ECOSYSTEM_PRODUCTS.length})}</p>
        <div className={styles.views} role="group" aria-label={W['list.show']}>
          {VIEWS.map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => history.replace({pathname, search: id === 'grid' ? '' : `?view=${id}`})}>
              {W[`list.${id}`]}
            </button>
          ))}
        </div>
        {view === 'table' ? <ProductTable /> : (
          <ul className={view === 'grid' ? styles.grid : styles.list}>
            {ECOSYSTEM_PRODUCTS.map((product) => (
              <li key={product.id}>
                <img src={product.logo} alt="" width={40} height={40} loading="lazy" />
                <div>
                  <Heading as="h2" className={styles.name}>{product.name}</Heading>
                  <p className={styles.kind}>{product.kind}</p>
                  <p>{product.line}</p>
                  <Links product={product} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>
    </Layout>
  );
}
