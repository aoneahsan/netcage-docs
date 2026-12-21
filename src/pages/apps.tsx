import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {APPS_PAGE, CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import styles from './apps.module.css';

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  return (
    <Layout title="Get NetCage: Android APK, website and docs" description="Where to get the NetCage Android app, its website and its documentation, with what each one is for. The app is a signed APK; NetCage is not on Google Play.">
      <main className="container margin-vert--xl">
        <Heading as="h1">{APPS_PAGE.title}</Heading>
        <p className={styles.lead}>{APPS_PAGE.lead}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{platform.name}</span>
                <Heading as="h2" className={styles.title}>{platform.title}</Heading>
                <p>{platform.text}</p>
                {current
                  ? <span className={styles.here}>You're reading it</span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.href}>{platform.cta}</Link>}
              </article>
            );
          })}
        </div>
        <p className="margin-top--lg">
          Installing for the first time? <Link to="/install-and-setup">Install and setup</Link> goes through it in order.
          Already have NetCage? <Link to="/app-updates">Updates</Link> shows how to put a new version over the old one.
        </p>
        <p>NetCage runs on Android only. There is no iPhone or desktop version.</p>
      </main>
    </Layout>
  );
}
