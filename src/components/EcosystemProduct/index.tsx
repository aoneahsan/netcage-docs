import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {ECOSYSTEM_PRODUCTS, PAGES_CHECKED_ON, type EcosystemProduct} from '@site/src/data/ecosystem';
import styles from './styles.module.css';

const SITE = 'https://netcage-docs.aoneahsan.com';
const PERSON = {'@id': 'https://aoneahsan.com/#person'};

/** The page's own words, from `src/content/ecosystem/<id>.json` (`plugins/ecosystem-pages`). */
interface ProductWords {
  readonly id: string;
  readonly title: string;
  readonly intro: string;
  readonly sections: readonly {readonly heading: string; readonly body: string}[];
}

const longDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(`${iso}T00:00:00Z`));

/** The page as schema.org sees it. A developer's own site is about a person, never an app. */
function schemaOf(product: EcosystemProduct, page: ProductWords): readonly object[] {
  const url = `${SITE}/ecosystem/${product.id}/`;
  const about =
    product.id === 'aoneahsan-portfolio'
      ? PERSON
      : {'@type': 'SoftwareApplication', name: product.name, url: product.url, description: product.line, creator: PERSON};
  return [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, name: page.title, description: page.intro, url,
      inLanguage: 'en-GB', dateModified: PAGES_CHECKED_ON, isPartOf: {'@id': `${SITE}/#website`}, about,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: 'NetCage documentation', item: `${SITE}/`},
        {'@type': 'ListItem', position: 2, name: 'More from Zaions', item: `${SITE}/ecosystem/`},
        {'@type': 'ListItem', position: 3, name: product.name, item: url},
      ],
    },
  ];
}

const slug = (heading: string): string => heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** `/ecosystem/<id>/`: one other Zaions product, in the words of these docs. */
export default function EcosystemProductPage({page}: {readonly page: ProductWords}): ReactNode {
  const all = ECOSYSTEM_PRODUCTS;
  const at = all.findIndex((entry) => entry.id === page.id);
  const product = all[at]!;
  const before = all[(at + all.length - 1) % all.length]!;
  const after = all[(at + 1) % all.length]!;
  return (
    <Layout title={page.title} description={page.intro}>
      <Head>
        {schemaOf(product, page).map((item, index) => (
          <script key={index} type="application/ld+json">{JSON.stringify(item)}</script>
        ))}
      </Head>
      <main className={`container margin-vert--xl ${styles.page}`}>
        <nav aria-label="Breadcrumbs" className={styles.crumbs}>
          <Link to="/ecosystem/">More from Zaions</Link> <span aria-hidden="true">/</span> <span aria-current="page">{product.name}</span>
        </nav>
        <Heading as="h1">{page.title}</Heading>
        <p className={styles.lead}>{page.intro}</p>
        <div className={styles.product}>
          <img src={product.logo} alt="" width={56} height={56} />
          <p>
            <strong>{product.name}</strong>
            <span>{product.kind}</span>
          </p>
          <OwnLink href={product.url} className="button button--primary">Visit {product.visitName}</OwnLink>
          {product.docsUrl === null ? null : <OwnLink href={product.docsUrl} className="button button--secondary">{product.visitName} documentation</OwnLink>}
        </div>
        {page.sections.map((section) => (
          <section key={section.heading}>
            <Heading as="h2" id={slug(section.heading)}>{section.heading}</Heading>
            <p>{section.body}</p>
          </section>
        ))}
        <p className={styles.checked}>
          Checked on its own site, <time dateTime={PAGES_CHECKED_ON}>{longDate(PAGES_CHECKED_ON)}</time>.
        </p>
        <nav aria-label="More products" className="pagination-nav">
          <Link className="pagination-nav__link pagination-nav__link--prev" to={`/ecosystem/${before.id}/`}>
            <div className="pagination-nav__sublabel">Previous</div>
            <div className="pagination-nav__label">{before.name}</div>
          </Link>
          <Link className="pagination-nav__link pagination-nav__link--next" to={`/ecosystem/${after.id}/`}>
            <div className="pagination-nav__sublabel">Next</div>
            <div className="pagination-nav__label">{after.name}</div>
          </Link>
        </nav>
      </main>
    </Layout>
  );
}
