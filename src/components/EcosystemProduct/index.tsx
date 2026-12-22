import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {ECOSYSTEM_PRODUCTS, PAGES_CHECKED_ON, type EcosystemProduct} from '@site/src/data/ecosystem';
import {SITE_URL} from '@site/src/data/publisher';
import {localPath, type Locale} from '@site/src/i18n/locales';
import {fill, longDate, useLocale} from '@site/src/i18n/words';
import W from '@words/ecosystem.json';
import S from '@words/site.json';
import styles from './styles.module.css';

const PERSON = {'@id': 'https://aoneahsan.com/#person'};

/** The page's own words, from `ecosystem-pages.json` in the words files (`plugins/ecosystem-pages`). */
interface ProductWords {
  readonly id: string;
  readonly title: string;
  readonly intro: string;
  readonly sections: readonly {readonly heading: string; readonly body: string}[];
}

/** The page as schema.org sees it. A developer's own site is about a person, never an app. */
function schemaOf(product: EcosystemProduct, page: ProductWords, locale: Locale): readonly object[] {
  const home = `${SITE_URL}${localPath(locale, '/')}`;
  const url = `${home}ecosystem/${product.id}/`;
  const about =
    product.id === 'aoneahsan-portfolio'
      ? PERSON
      : {'@type': 'SoftwareApplication', name: product.name, url: product.url, description: product.line, creator: PERSON};
  return [
    {
      '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#page`, name: page.title, description: page.intro, url,
      inLanguage: locale, dateModified: PAGES_CHECKED_ON, isPartOf: {'@id': `${SITE_URL}/#website`}, about,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: S['site.name'], item: home},
        {'@type': 'ListItem', position: 2, name: W['eco.title'], item: `${home}ecosystem/`},
        {'@type': 'ListItem', position: 3, name: product.name, item: url},
      ],
    },
  ];
}

/** `/ecosystem/<id>/`: one other Zaions product, in the words of these docs. */
export default function EcosystemProductPage({page}: {readonly page: ProductWords}): ReactNode {
  const locale = useLocale();
  const all = ECOSYSTEM_PRODUCTS;
  const at = all.findIndex((entry) => entry.id === page.id);
  const product = all[at]!;
  const before = all[(at + all.length - 1) % all.length]!;
  const after = all[(at + 1) % all.length]!;
  const [beforeDate = '', afterDate = ''] = W['page.checked'].split('{date}');
  return (
    <Layout title={page.title} description={page.intro}>
      <Head>
        {schemaOf(product, page, locale).map((item, index) => (
          <script key={index} type="application/ld+json">{JSON.stringify(item)}</script>
        ))}
      </Head>
      <main className={`container margin-vert--xl ${styles.page}`}>
        <nav aria-label={S['crumbs.label']} className={styles.crumbs} data-crumbs>
          <Link to="/ecosystem/">{W['eco.title']}</Link> <span aria-hidden="true">/</span> <span aria-current="page">{product.name}</span>
        </nav>
        <Heading as="h1">{page.title}</Heading>
        <p className={styles.lead}>{page.intro}</p>
        <div className={styles.product}>
          <img src={product.logo} alt="" width={56} height={56} />
          <p>
            <strong>{product.name}</strong>
            <span>{product.kind}</span>
          </p>
          <OwnLink href={product.url} className="button button--primary">{fill(W['eco.visit'], {name: product.visitName})}</OwnLink>
          {product.docsUrl === null ? null : <OwnLink href={product.docsUrl} className="button button--secondary">{fill(W['eco.docs'], {name: product.visitName})}</OwnLink>}
        </div>
        {page.sections.map((section, index) => (
          <section key={section.heading}>
            <Heading as="h2" id={`part-${index + 1}`}>{section.heading}</Heading>
            <p>{section.body}</p>
          </section>
        ))}
        <p className={styles.checked}>
          {beforeDate}<time dateTime={PAGES_CHECKED_ON}>{longDate(PAGES_CHECKED_ON, locale)}</time>{afterDate}
        </p>
        <nav aria-label={W['page.more']} className="pagination-nav">
          <Link className="pagination-nav__link pagination-nav__link--prev" to={`/ecosystem/${before.id}/`}>
            <div className="pagination-nav__sublabel">{W['page.before']}</div>
            <div className="pagination-nav__label">{before.name}</div>
          </Link>
          <Link className="pagination-nav__link pagination-nav__link--next" to={`/ecosystem/${after.id}/`}>
            <div className="pagination-nav__sublabel">{W['page.after']}</div>
            <div className="pagination-nav__label">{after.name}</div>
          </Link>
        </nav>
      </main>
    </Layout>
  );
}
