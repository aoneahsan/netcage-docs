import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import {usePluginData} from '@docusaurus/useGlobalData';
import type {SiteIndex} from '../../plugins/site-index';
import {fill, longDate, Rich, useLocale} from '@site/src/i18n/words';
import W from '@words/lists.json';

/**
 * The browsable half of the feed pair, alongside the generated `/feed.xml`.
 *
 * Both are built from the changelog, so subscribing and reading the page can never disagree about
 * what shipped. The feed itself is English; this page is in the reader's language.
 */
export default function FeedPage(): ReactNode {
  const {releases, status} = usePluginData('site-index') as SiteIndex;
  const locale = useLocale();
  const [before = '', after = ''] = W['feed.lead'].split('{feed}');

  return (
    <Layout title={W['feed.head.title']} description={W['feed.head.description']}>
      <main className="container margin-vert--lg">
        <h1>{W['feed.title']}</h1>
        <p>
          <Rich>{before}</Rich><a href="/feed.xml">feed.xml</a><Rich>{after}</Rich>
        </p>

        {releases.length === 0 ? <p>{status}</p> : null}

        <ul>
          {releases.map((release) => (
            <li key={release.version} style={{marginBottom: '1rem'}}>
              <Link to="/changelog">
                <strong>{fill(W['feed.release'], {version: release.version})}</strong>
              </Link>{' '}
              <time dateTime={release.date}>{longDate(release.date, locale)}</time>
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
