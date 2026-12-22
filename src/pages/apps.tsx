import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import {PERSON_ID} from '@site/src/data/publisher';
import {Rich} from '@site/src/i18n/words';
import W from '@words/lists.json';
import S from '@words/site.json';
import styles from './apps.module.css';

/** The types the website's own `/apps` gives the same three places. */
const SCHEMA_TYPE = {apk: 'SoftwareApplication', web: 'WebApplication', docs: 'WebSite'} as const;

/** One schema.org item per released surface, in the words the page shows. */
const SURFACES = PLATFORMS.map(({id, href}) => ({
  '@context': 'https://schema.org',
  '@type': SCHEMA_TYPE[id],
  name: id === 'docs' ? S['site.name'] : S[`surface.${id}`],
  description: W[`apps.${id}.text`],
  url: href,
  ...(id === 'apk' ? {operatingSystem: 'Android 8.0+', applicationCategory: 'UtilitiesApplication'} : {}),
  author: {'@id': PERSON_ID},
}));

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  return (
    <Layout title={W['apps.head.title']} description={W['apps.head.description']}>
      <Head>
        {SURFACES.map((surface) => (
          <script key={surface.url} type="application/ld+json">{JSON.stringify(surface)}</script>
        ))}
      </Head>
      <main className="container margin-vert--xl">
        <Heading as="h1">{W['apps.title']}</Heading>
        <p className={styles.lead}>{W['apps.lead']}</p>
        <div className={styles.grid}>
          {PLATFORMS.map(({id, href, primary}) => (
            <article key={id} className={styles.card}>
              <span className={styles.kicker}>{S[`surface.${id}`]}</span>
              <Heading as="h2" className={styles.title}>{W[`apps.${id}.title`]}</Heading>
              <p>{W[`apps.${id}.text`]}</p>
              {id === CURRENT_SURFACE
                ? <span className={styles.here}>{W['apps.here']}</span>
                : <OwnLink className={primary ? 'button button--primary' : 'button button--secondary'} href={href}>{W[`apps.${id as Exclude<typeof id, 'docs'>}.cta`]}</OwnLink>}
            </article>
          ))}
        </div>
        <p className="margin-top--lg"><Rich>{W['apps.next']}</Rich></p>
        <p>{W['apps.only']}</p>
      </main>
    </Layout>
  );
}
