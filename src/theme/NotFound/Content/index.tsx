import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import type {Props} from '@theme/NotFound/Content';
import Heading from '@theme/Heading';

import OwnLink from '@site/src/components/OwnLink';
import W from '@words/site.json';

import styles from './styles.module.css';

/** The website's contact page, where a reader can report the link that brought them here. */
const CONTACT_URL = 'https://netcage.aoneahsan.com/contact';

/**
 * The body of the docs 404, ejected from theme-classic's `NotFound/Content`.
 *
 * The stock text told the reader to find "the owner of the site that linked you", which leaves them
 * with nowhere to go. This version keeps the theme's markup and grid, and gives two exits instead:
 * the docs home, and the NetCage team. The theme's `NotFound` page still wraps it in `Layout`, so
 * only what sits inside the page changes.
 */
export default function NotFoundContent({className}: Props): ReactNode {
  return (
    <main className={clsx('container margin-vert--xl', className)}>
      <div className="row">
        <div className="col col--6 col--offset-3">
          <Heading as="h1" className="hero__title">
            {W['lost.heading']}
          </Heading>
          <p>
            {W['lost.cause']}
          </p>
          <p>
            {W['lost.next']}
          </p>
          <div className={styles.exits}>
            <Link className="button button--primary" to="/">
              {W['lost.home']}
            </Link>
            <OwnLink href={CONTACT_URL} className="button button--outline button--primary">{W['lost.contact']}</OwnLink>
          </div>
        </div>
      </div>
    </main>
  );
}
