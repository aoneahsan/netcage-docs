import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {SiteIndex} from '../../plugins/site-index';

/**
 * The browsable half of the feed pair, alongside the generated `/feed.xml`.
 *
 * Both are built from the changelog, so subscribing and reading the page can never disagree about
 * what shipped.
 */
export default function FeedPage(): React.ReactElement {
  const {releases, status} = usePluginData('site-index') as SiteIndex;

  return (
    <Layout title="NetCage release feed: every Android version" description="Every NetCage release, newest first, with its version, its date and the changes it brought to the Android app. Subscribe with the RSS feed to hear of the next.">
      <main className="container margin-vert--lg">
        <h1>Release feed</h1>
        <p>
          Subscribe with <a href="/feed.xml">feed.xml</a>, or read the full notes on the{' '}
          <Link to="/changelog">changelog</Link>.
        </p>

        {releases.length === 0 ? <p>{status}</p> : null}

        <ul>
          {releases.map((release) => (
            <li key={release.version} style={{marginBottom: '1rem'}}>
              <Link to="/changelog">
                <strong>NetCage {release.version}</strong>
              </Link>{' '}
              <time dateTime={release.date}>{release.date}</time>
              {release.summary ? (
                <div style={{opacity: 0.75, fontSize: '0.9em'}}>{release.summary}</div>
              ) : null}
            </li>
          ))}
        </ul>
      </main>
    </Layout>
  );
}
