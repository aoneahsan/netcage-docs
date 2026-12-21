import type {ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {ABOUT_PAGE, JOURNEY} from '@site/src/data/about';
import styles from './about-developer.module.css';

const SITE = 'https://netcage-docs.aoneahsan.com';
const PAGE_URL = `${SITE}/about-developer/`;
const PERSON_ID = 'https://aoneahsan.com/#person';

/** The Person node is in every page's head (`src/data/publisher.ts`); this page is about it. */
const SCHEMA = [
  {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${PAGE_URL}#page`,
    name: ABOUT_PAGE.title,
    description: ABOUT_PAGE.description,
    url: PAGE_URL,
    inLanguage: 'en-GB',
    isPartOf: {'@id': `${SITE}/#website`},
    about: {'@id': PERSON_ID},
    mainEntity: {'@id': PERSON_ID},
    dateModified: ABOUT_PAGE.lastmod,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'NetCage documentation', item: `${SITE}/`},
      {'@type': 'ListItem', position: 2, name: 'About the developer', item: PAGE_URL},
    ],
  },
];

const longDate = (iso: string): string =>
  new Intl.DateTimeFormat('en-GB', {dateStyle: 'long', timeZone: 'UTC'}).format(new Date(`${iso}T00:00:00Z`));

/**
 * `/about-developer/`: who built NetCage and why, the dated journey, how it is made, his and Zaions'
 * places, and how to reach the team. The website carries the same sections in its own words at
 * `/about-developer`; every link to his sites is followed (`OwnLink`).
 */
export default function AboutDeveloper(): ReactNode {
  return (
    <Layout title={ABOUT_PAGE.title} description={ABOUT_PAGE.description}>
      <Head>
        {SCHEMA.map((item) => (
          <script key={item['@type']} type="application/ld+json">{JSON.stringify(item)}</script>
        ))}
      </Head>
      <main className="container margin-vert--xl">
        <nav aria-label="Breadcrumbs" className={styles.crumbs}>
          <Link to="/">Docs</Link> <span aria-hidden="true">/</span> <span aria-current="page">About the developer</span>
        </nav>
        <Heading as="h1">Built by Ahsan Mahmood</Heading>
        <p className={styles.lead}>
          Ahsan Mahmood, known online as <code>aoneahsan</code>, built NetCage. He started it because apps whose whole
          job is local, a photo viewer or a film already downloaded, still get the internet the moment they’re
          installed.
        </p>
        <p className={styles.actions}>
          <OwnLink href="https://aoneahsan.com" className="button button--primary">Visit Ahsan’s portfolio</OwnLink>
          <OwnLink href="https://zaions.com" className="button button--secondary">Zaions, the team behind NetCage</OwnLink>
        </p>

        <Heading as="h2" id="vision">Why NetCage exists</Heading>
        <p>
          Android grants internet access to any app that declares it, at install, and most phones have no per-app
          switch to withdraw it. Ahsan wanted that switch for apps that never need a server: viewers, readers, file
          managers, media that is already on the phone.
        </p>
        <p>
          NetCage is the switch. A caged app can’t connect on Wi-Fi or mobile, in the foreground or the background,
          and apps you haven’t caged keep their normal route. <Link to="/how-it-works">How it works</Link> explains the
          mechanism; <Link to="/limitations">Limitations</Link> lists what a per-app cage can’t do. It filters no
          domains, ads or content.
        </p>
        <p className={styles.note}>
          He recorded the idea on <time dateTime="2026-11-07">7 November 2026</time>. The record is shorter than this
          section, and franker.
        </p>

        <Heading as="h2" id="journey">How NetCage got here</Heading>
        <p>
          Each row is dated from a commit in the app, website or documentation repository, a recorded decision, or the
          release record. Steps nobody can date are left out. Version details are in the{' '}
          <Link to="/changelog">changelog</Link>.
        </p>
        <div className={styles.scroll} tabIndex={0} role="region" aria-label="NetCage history, oldest first">
          <table>
            <thead>
              <tr><th scope="col">Date</th><th scope="col">What happened</th><th scope="col">Dated by</th></tr>
            </thead>
            <tbody>
              {JOURNEY.map((step) => (
                <tr key={step.event}>
                  <td><time dateTime={step.date}>{longDate(step.date)}</time></td>
                  <td>{step.event}</td>
                  <td>{step.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Heading as="h2" id="built">How it’s made</Heading>
        <ul className={styles.facts}>
          <li><b>The app.</b> Kotlin and Jetpack Compose, for Android 8.0 and newer, built on Android’s VPN slot. No root needed; the root engine is opt-in and labelled experimental.</li>
          <li><b>Accounts.</b> Optional, and Google sign-in only. Caging works signed out and offline; <Link to="/account-and-sync">Support, backup and account</Link> covers what an account adds.</li>
          <li><b>Ads.</b> No third-party ad SDK. The house slot shows only the developer’s own apps. NetCage still connects for its own analytics and crash reports; <Link to="/privacy">Privacy</Link> has the detail.</li>
          <li><b>Updates.</b> A signed APK from the website’s <OwnLink href="https://netcage.aoneahsan.com/download">download page</OwnLink>, checked by its SHA-256. Wording fixes arrive as signed files the app uses from its next start.</li>
          <li><b>This site.</b> Docusaurus, prerendered, written in British English. Its source is public on <OwnLink href="https://github.com/aoneahsan/netcage-docs">GitHub</OwnLink>.</li>
        </ul>

        <Heading as="h2" id="more">More from Ahsan and Zaions</Heading>
        <ul className={styles.places}>
          <li><Link to="/ecosystem/">More from Zaions</Link>: the other products the same team makes, with their documentation.</li>
          <li><OwnLink href="https://aoneahsan.com/projects">aoneahsan.com/projects</OwnLink>: his project pages, NetCage’s included.</li>
          <li><OwnLink href="https://zaions.com">zaions.com</OwnLink>: the company he founded, which publishes NetCage.</li>
          <li><OwnLink href="https://github.com/aoneahsan">github.com/aoneahsan</OwnLink>: his public repositories.</li>
          <li><OwnLink href="https://www.linkedin.com/in/aoneahsan">LinkedIn</OwnLink>: his professional profile.</li>
        </ul>

        <Heading as="h2" id="contact">Reaching the team</Heading>
        <p>
          Questions about NetCage go to the team: use the{' '}
          <OwnLink href="https://netcage.aoneahsan.com/contact">contact page on the website</OwnLink>, or support inside
          the app once you’re signed in. The website has its own{' '}
          <OwnLink href="https://netcage.aoneahsan.com/about-developer">About the developer</OwnLink> page too.
        </p>
      </main>
    </Layout>
  );
}
