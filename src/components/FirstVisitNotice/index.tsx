import React, {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import W from '@words/site.json';

import {Rich} from '@site/src/i18n/words';
import {readSync, writeSync} from '@site/src/lib/storage';

import styles from './styles.module.css';

/** When this browser first showed the bar. Marked the moment it shows, never on dismissal. */
const SEEN_KEY = 'notice.seen';

/** Leaves by itself after 10 seconds; hovering or focusing it holds the timer (WCAG 2.2.1). */
const AUTO_CLOSE_MS = 10_000;

/**
 * The first-visit bar, the docs twin of the website's: one quiet bar at the bottom, `role="status"`,
 * one sentence, the line that says the site counts how it is used, and Okay. Never a dialog: no
 * scrim, no focus trap, no heading, and the page stays usable under it.
 *
 * It is also the telling for this site's analytics, which run from the first visit with no switch.
 * The docs have no accounts, so the browser's mark is the whole once-only rule.
 */
export default function FirstVisitNotice(): ReactNode {
  const [open, setOpen] = useState(false);

  // Client only: the server render never shows it, so a reader never sees it flash and vanish.
  useEffect(() => {
    if (readSync<string | null>(SEEN_KEY, null) !== null) return;
    writeSync(SEEN_KEY, new Date().toISOString());
    setOpen(true);
  }, []);

  return open ? <NoticeBar onClose={() => setOpen(false)} /> : null;
}

function NoticeBar({onClose}: {readonly onClose: () => void}): ReactNode {
  const barRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  const hold = useCallback((): void => {
    window.clearTimeout(timerRef.current);
    timerRef.current = undefined;
  }, []);
  const arm = useCallback((): void => {
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(onClose, AUTO_CLOSE_MS);
  }, [onClose]);

  useEffect(() => {
    arm();
    return hold;
  }, [arm, hold]);

  return (
    <div className={styles.wrap}>
      <div
        ref={barRef}
        role="status"
        aria-live="polite"
        className={styles.bar}
        onPointerEnter={hold}
        onPointerLeave={() => {
          if (!barRef.current?.contains(document.activeElement)) arm();
        }}
        onFocus={hold}
        onBlur={(event) => {
          if (!barRef.current?.contains(event.relatedTarget as Node | null)) arm();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onClose();
        }}>
        <p className={styles.text}>
          <Rich>{W['notice.body']}</Rich>
          <span className={styles.counts}>{W['notice.counts']}</span>
        </p>
        <button type="button" className="button button--primary button--sm" onClick={onClose}>
          {W['notice.okay']}
        </button>
      </div>
    </div>
  );
}
