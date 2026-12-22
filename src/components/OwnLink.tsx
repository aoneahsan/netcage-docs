import type {ReactNode} from 'react';
import NewTabHint from '@site/src/components/NewTabHint';
import {inReadersLanguage} from '@site/src/i18n/locales';
import {useLocale} from '@site/src/i18n/words';
import {externalLinkPolicy} from '@site/src/lib/linkPolicy';

/** An outbound link on a React page, with the same policy every markdown link gets. */
export default function OwnLink({
  href,
  children,
  className,
}: {
  readonly href: string;
  readonly children: ReactNode;
  readonly className?: string;
}): ReactNode {
  const locale = useLocale();
  const policy = externalLinkPolicy(href);
  return (
    <a href={inReadersLanguage(href, locale)} className={className} target={policy?.target} rel={policy?.rel}>
      {children}
      {policy ? <NewTabHint /> : null}
    </a>
  );
}
