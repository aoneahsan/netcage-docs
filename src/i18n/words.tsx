import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import OwnLink from '@site/src/components/OwnLink';
import {ENGLISH, isLocale, LOCALE_META, type Locale} from './locales';

/**
 * The words of the page being drawn. `@words/<file>.json` is the folder of the language being built, so a page carries
 * its own language and no other. A sentence may hold `{name}`, `**bold**`, `` `code` `` and `[words](address)`.
 */

/** The language of the page. */
export function useLocale(): Locale {
  const {i18n} = useDocusaurusContext();
  return isLocale(i18n.currentLocale) ? i18n.currentLocale : ENGLISH;
}

/** Fills the `{name}` holes in a sentence. */
export const fill = (sentence: string, holes: Readonly<Record<string, string | number>>): string =>
  sentence.replace(/\{(\w+)\}/g, (hole, name: string) => String(holes[name] ?? hole));

/** `2026-12-21` as the language writes a date: "21 December 2026". */
export const longDate = (iso: string, locale: Locale): string =>
  new Intl.DateTimeFormat(LOCALE_META[locale].format, {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'}).format(
    new Date(`${iso}T00:00:00Z`),
  );

const MARKS = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

/** A sentence with its links, bold words and code drawn. A link to another site follows the site's link policy. */
export function Rich({children}: {readonly children: string}): ReactNode {
  const pieces: ReactNode[] = [];
  let at = 0;
  for (const mark of children.matchAll(MARKS)) {
    const [whole, label, href = '', bold, code] = mark;
    pieces.push(children.slice(at, mark.index));
    if (label !== undefined) {
      pieces.push(href.startsWith('/') ? <Link key={mark.index} to={href}>{label}</Link> : <OwnLink key={mark.index} href={href}>{label}</OwnLink>);
    } else pieces.push(bold === undefined ? <code key={mark.index}>{code}</code> : <b key={mark.index}>{bold}</b>);
    at = mark.index + whole.length;
  }
  return [...pieces, children.slice(at)];
}
