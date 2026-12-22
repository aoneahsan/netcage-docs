import React, {lazy, Suspense, useEffect, useState, type ReactNode} from 'react';
// The letters of the language being built (`src/css/scripts/<locale>/face.css`).
import '@script/face.css';

/** Its own file, with the storage library it needs: most page views are not a first visit. */
const FirstVisitNotice = lazy(() => import('@site/src/components/FirstVisitNotice'));

/**
 * The site's root, wrapped only to carry the first-visit bar. Root stays mounted across client-side
 * navigation, so the bar lives through page changes until it closes or its timer ends. The bar loads
 * once the page has loaded and the browser is idle, so it never delays the page it sits on.
 */
export default function Root({children}: {readonly children: ReactNode}): ReactNode {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    let idleCallback: number | undefined;
    const ready = (): void => setIdle(true);
    const whenLoaded = (): void => {
      // Safari has no requestIdleCallback.
      if (typeof window.requestIdleCallback === 'function') {
        idleCallback = window.requestIdleCallback(ready, {timeout: 2000});
      } else {
        window.setTimeout(ready, 200);
      }
    };
    if (document.readyState === 'complete') whenLoaded();
    else window.addEventListener('load', whenLoaded, {once: true});
    return () => {
      window.removeEventListener('load', whenLoaded);
      if (idleCallback !== undefined) window.cancelIdleCallback(idleCallback);
    };
  }, []);

  return (
    <>
      {children}
      {idle ? (
        <Suspense fallback={null}>
          <FirstVisitNotice />
        </Suspense>
      ) : null}
    </>
  );
}
