import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {ABOUT_LASTMOD, JOURNEY} from '@site/src/data/about';
import {SITE_URL} from '@site/src/data/publisher';
import {localPath} from '@site/src/i18n/locales';
import {longDate, Rich, useLocale} from '@site/src/i18n/words';
import W from '@words/about.json';
import S from '@words/site.json';
import styles from './about-developer.module.css';

const PERSON_ID = 'https://aoneahsan.com/#person';
/** The day the vision record was written (`docs/OWNER-VISION.md` in the project's own records). */
const VISION_DATE = '2026-11-07';

/**
 * `/about-developer/`: who built NetCage and why, the dated journey, how it is made, his and Zaions'
 * places, and how to reach the team. The website carries the same sections in its own words at
 * `/about-developer`; every link to his sites is followed (`OwnLink`).
 */
export default function AboutDeveloper(): ReactNode {
  const locale = useLocale();
  const home = `${SITE_URL}${localPath(locale, '/')}`;
  const url = `${home}about-developer/`;
  /* The Person node is in every page's head (`src/data/publisher.ts`); this page is about it. */
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${url}#page`,
      name: W['about.head.title'],
      description: W['about.head.description'],
      url,
      inLanguage: locale,
      isPartOf: {'@id': `${SITE_URL}/#website`},
      about: {'@id': PERSON_ID},
      mainEntity: {'@id': PERSON_ID},
      dateModified: ABOUT_LASTMOD,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {'@type': 'ListItem', position: 1, name: S['site.name'], item: home},
        {'@type': 'ListItem', position: 2, name: W['about.crumb'], item: url},
      ],
    },
  ];
  const [beforeDate = '', afterDate = ''] = W['about.vision.note'].split('{date}');
  return (
    <Layout title={W['about.head.title']} description={W['about.head.description']}>
      <Head>
        {schema.map((item) => (
          <script key={item['@type']} type="application/ld+json">{JSON.stringify(item)}</script>
        ))}
      </Head>
      <main className="container margin-vert--xl">
        <nav aria-label={S['crumbs.label']} className={styles.crumbs} data-crumbs>
          <Link to="/">{S['nav.docs']}</Link> <span aria-hidden="true">/</span> <span aria-current="page">{W['about.crumb']}</span>
        </nav>
        <Heading as="h1">{W['about.title']}</Heading>
        <p className={styles.lead}><Rich>{W['about.lead']}</Rich></p>
        <p className={styles.actions}>
          <OwnLink href="https://aoneahsan.com" className="button button--primary">{W['about.portfolio']}</OwnLink>
          <OwnLink href="https://zaions.com" className="button button--secondary">{W['about.zaions']}</OwnLink>
        </p>

        <Heading as="h2" id="vision">{W['about.vision']}</Heading>
        <p><Rich>{W['about.vision.1']}</Rich></p>
        <p><Rich>{W['about.vision.2']}</Rich></p>
        <p className={styles.note}>
          {beforeDate}<time dateTime={VISION_DATE}>{longDate(VISION_DATE, locale)}</time>{afterDate}
        </p>

        <Heading as="h2" id="journey">{W['about.journey']}</Heading>
        <p><Rich>{W['about.journey.lead']}</Rich></p>
        <div className={styles.scroll} tabIndex={0} role="region" aria-label={W['about.journey.region']}>
          <table>
            <thead>
              <tr><th scope="col">{W['about.journey.date']}</th><th scope="col">{W['about.journey.event']}</th><th scope="col">{W['about.journey.source']}</th></tr>
            </thead>
            <tbody>
              {JOURNEY.map(({step, date, source}) => (
                <tr key={step}>
                  <td><time dateTime={date}>{longDate(date, locale)}</time></td>
                  <td>{W[step]}</td>
                  <td>{W[source]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Heading as="h2" id="built">{W['about.made']}</Heading>
        <ul className={styles.facts}>
          {(['about.made.1', 'about.made.2', 'about.made.3', 'about.made.4', 'about.made.5'] as const).map((key) => (
            <li key={key}><Rich>{W[key]}</Rich></li>
          ))}
        </ul>

        <Heading as="h2" id="more">{W['about.more']}</Heading>
        <ul className={styles.places}>
          {(['about.more.1', 'about.more.2', 'about.more.3', 'about.more.4', 'about.more.5'] as const).map((key) => (
            <li key={key}><Rich>{W[key]}</Rich></li>
          ))}
        </ul>

        <Heading as="h2" id="contact">{W['about.contact']}</Heading>
        <p><Rich>{W['about.contact.body']}</Rich></p>
      </main>
    </Layout>
  );
}
