import {useEffect, useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import {matchPath, useLocation} from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import routes from '@generated/routes';
import W from '@words/site.json';
import {isLocale, LOCALE_META} from '@site/src/i18n/locales';
import {useLocale} from '@site/src/i18n/words';
import styles from './styles.module.css';

/** Whether an address is a page. The docs sit at the site's root, so their own route also takes every unknown address. */
const isPage = (pathname: string, list: typeof routes = routes): boolean =>
  list.some(({path, routes: inside}) =>
    inside ? isPage(pathname, inside as typeof routes) : path !== '*' && matchPath(pathname, {path, exact: true}) !== null,
  );

/**
 * The language switch, as on the NetCage website: a globe in the header at every width, and a button naming the
 * language in use, first on the footer's last line. Both open one list of links to this same page in each language, so
 * a choice is an address: it can be shared, and it needs nothing kept in the browser.
 */
export default function LanguageControl({place}: {readonly place: 'header' | 'footer'}): ReactNode {
  const locale = useLocale();
  const {i18n, siteConfig} = useDocusaurusContext();
  const {pathname, search, hash} = useLocation();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const header = place === 'header';
  const listId = `languages-${place}`;
  // From an address that is no page, each language leads to its own home.
  const page = isPage(pathname) ? `${pathname.slice(siteConfig.baseUrl.length)}${search}${hash}` : '';

  useEffect(() => {
    if (!open) return undefined;
    box.current?.querySelector<HTMLAnchorElement>('[aria-current]')?.focus({preventScroll: true});
    const away = (event: PointerEvent): void => {
      if (event.target instanceof Node && !box.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', away);
    return () => document.removeEventListener('pointerdown', away);
  }, [open]);

  const onKeyDown = (event: KeyboardEvent): void => {
    if (!open) return;
    if (event.key === 'Escape') {
      setOpen(false);
      button.current?.focus();
      return;
    }
    const links = [...(box.current?.querySelectorAll<HTMLAnchorElement>('ul a') ?? [])];
    const at = links.findIndex((link) => link === document.activeElement);
    const to = {ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: links.length - 1}[event.key];
    if (to === undefined) return;
    event.preventDefault();
    links[(to + links.length) % links.length]?.focus();
  };

  return (
    <div
      ref={box}
      className={header ? styles.header : styles.footer}
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget instanceof Node && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        aria-expanded={open}
        aria-controls={listId}
        aria-label={header ? W['nav.language'] : undefined}
        onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 24 24" width={header ? 22 : 20} height={header ? 22 : 20} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.75">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
        </svg>
        {header ? null : (
          <>
            <span className="visually-hidden">{W['nav.language']}</span>
            <bdi>{LOCALE_META[locale].label}</bdi>
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m6 9 6 6 6-6" />
            </svg>
          </>
        )}
      </button>
      <ul id={listId} className={styles.list} hidden={!open}>
        {i18n.locales.filter(isLocale).map((code) => (
          <li key={code}>
            <a
              href={`${i18n.localeConfigs[code]?.baseUrl ?? '/'}${page}`}
              lang={code}
              hrefLang={code}
              aria-current={code === locale ? 'true' : undefined}>
              <bdi>{LOCALE_META[code].label}</bdi>
              {code === locale ? (
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.5 4.5L19 7.5" />
                </svg>
              ) : null}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
