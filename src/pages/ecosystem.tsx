import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import {useHistory, useLocation} from '@docusaurus/router';
import useIsBrowser from '@docusaurus/useIsBrowser';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {ECOSYSTEM_PRODUCTS, type EcosystemProduct} from '@site/src/data/ecosystem';
import styles from './ecosystem.module.css';

const SITE = 'https://netcage-docs.aoneahsan.com';
const VIEWS = [['grid', 'Grid'], ['list', 'List'], ['table', 'Table']] as const;
type View = (typeof VIEWS)[number][0];

/** Each product as schema.org sees it. A developer's own site is a website about a person, not an app. */
const schemaItem = (product: EcosystemProduct): object =>
  product.id === 'aoneahsan-portfolio'
    ? {'@type': 'WebSite', name: product.visitName, url: product.url, about: {'@id': 'https://aoneahsan.com/#person'}}
    : {'@type': 'SoftwareApplication', name: product.name, url: product.url, description: product.line, creator: {'@id': 'https://aoneahsan.com/#person'}};

const LIST = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'More from Zaions',
  url: `${SITE}/ecosystem/`,
  publisher: {'@id': 'https://zaions.com/#organization'},
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: ECOSYSTEM_PRODUCTS.map((product, index) => ({'@type': 'ListItem', position: index + 1, item: schemaItem(product)})),
  },
};

function Links({product}: {readonly product: EcosystemProduct}): ReactNode {
  return (
    <span className={styles.links}>
      <Link to={`/ecosystem/${product.id}/`} aria-label={`Details: ${product.name}`}>Details</Link>
      <OwnLink href={product.url}>Visit {product.visitName}</OwnLink>
      {product.docsUrl === null ? null : <OwnLink href={product.docsUrl}>{product.visitName} documentation</OwnLink>}
    </span>
  );
}

function ProductTable(): ReactNode {
  return (
    <div className={styles.scroll} tabIndex={0} role="region" aria-label="Products from Zaions">
      <table>
        <thead>
          <tr><th scope="col">Product</th><th scope="col">Kind</th><th scope="col">Who it’s for</th><th scope="col">Links</th></tr>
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
  const asked = isBrowser ? new URLSearchParams(search).get('view') : null;
  const view: View = VIEWS.find(([id]) => id === asked)?.[0] ?? 'grid';
  return (
    <Layout
      title="More from Zaions, the makers of NetCage"
      description="Who each of the other Zaions products is for, with a link to its site and its documentation: phone apps, web apps, command-line cleaners and developer packages.">
      <Head>
        <script type="application/ld+json">{JSON.stringify(LIST)}</script>
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">More from Zaions</Heading>
        <p className={styles.lead}>
          You’re reading the NetCage documentation. Zaions makes {ECOSYSTEM_PRODUCTS.length} other things, listed here by who they’re
          for, and most of them have documentation of their own, linked beside the product.
        </p>
        <div className={styles.views} role="group" aria-label="Show as">
          {VIEWS.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => history.replace({pathname, search: id === 'grid' ? '' : `?view=${id}`})}>
              {label}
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
