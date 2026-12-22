import type {ReactNode} from 'react';
import Footer from '@theme-original/Footer';
import type FooterType from '@theme/Footer';
import type {WrapperProps} from '@docusaurus/types';
import {useLocation} from '@docusaurus/router';
import useBaseUrl from '@docusaurus/useBaseUrl';
import MoreFromZaions from '@site/src/components/MoreFromZaions';

type Props = WrapperProps<typeof FooterType>;

/** The theme's footer, with "More from Zaions" above it on every page but the one that lists them all. */
export default function FooterWrapper(props: Props): ReactNode {
  const {pathname} = useLocation();
  const list = useBaseUrl('/ecosystem');
  return (
    <>
      {pathname.replace(/\/$/, '') === list.replace(/\/$/, '') ? null : <MoreFromZaions />}
      <Footer {...props} />
    </>
  );
}
