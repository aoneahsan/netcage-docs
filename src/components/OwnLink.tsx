import type {ReactNode} from 'react';
import NewTabHint from '@site/src/components/NewTabHint';
import {externalLinkPolicy} from '@site/src/lib/linkPolicy';

/** An outbound link on a React page, with the same policy every markdown link gets. */
export default function OwnLink({href, children}: {readonly href: string; readonly children: ReactNode}): ReactNode {
  const policy = externalLinkPolicy(href);
  return (
    <a href={href} target={policy?.target} rel={policy?.rel}>
      {children}
      {policy ? <NewTabHint /> : null}
    </a>
  );
}
