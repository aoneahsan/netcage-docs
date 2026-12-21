/** How long a page nobody has touched is left alone. */
const QUIET_MS = 8000;
const FIRST_TOUCH = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;

let quiet = false;
let watching = false;
const waiting: (() => void)[] = [];

function release(): void {
  if (quiet) return;
  quiet = true;
  for (const name of FIRST_TOUCH) window.removeEventListener(name, release, true);
  document.removeEventListener('visibilitychange', releaseWhenHidden);
  // One task each, so no two of them add up to a long one.
  for (const run of waiting.splice(0)) window.setTimeout(run, 0);
}

function releaseWhenHidden(): void {
  if (document.visibilityState === 'hidden') release();
}

/**
 * Runs work the reader is not waiting for. It starts at the first touch, key or scroll, when the tab is hidden, or
 * 8 seconds after the page loaded, whichever comes first, so nothing competes with the page while it opens and a
 * short visit is still counted. The product website holds its own start-up work the same way.
 */
export function afterQuietStart(run: () => void): void {
  if (quiet) {
    window.setTimeout(run, 0);
    return;
  }
  waiting.push(run);
  if (watching) return;
  watching = true;
  for (const name of FIRST_TOUCH) window.addEventListener(name, release, {capture: true, passive: true});
  document.addEventListener('visibilitychange', releaseWhenHidden);
  const count = (): void => void window.setTimeout(release, QUIET_MS);
  if (document.readyState === 'complete') count();
  else window.addEventListener('load', count, {once: true});
}
