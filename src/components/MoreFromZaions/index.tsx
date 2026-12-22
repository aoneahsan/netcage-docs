import {useRef, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import OwnLink from '@site/src/components/OwnLink';
import {FEATURED_PRODUCTS} from '@site/src/data/ecosystem';
import {fill} from '@site/src/i18n/words';
import W from '@words/ecosystem.json';
import {useSlides} from './useSlides';
import styles from './styles.module.css';

function Glyph({path}: {readonly path: string}): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * "More from Zaions", above the footer of every page but `/ecosystem/`, which lists them all. The
 * main products in the owner's order, in the page's opposite colours so the band reads as a separate
 * place. Every card is in the served HTML; the script only moves the row.
 */
export default function MoreFromZaions(): ReactNode {
  const rowRef = useRef<HTMLUListElement>(null);
  const slides = useSlides(rowRef);
  return (
    <section {...slides.holdProps} className={styles.band} data-showcase="more-from-zaions" aria-labelledby="more-from-zaions">
      <div className="container">
        <div className={styles.head}>
          <div>
            <Heading as="h2" id="more-from-zaions" className={styles.title}>{W['eco.title']}</Heading>
            <p className={styles.lead}>{W['eco.lead']}</p>
          </div>
          <div className={styles.controls}>
            <button type="button" aria-label={W['eco.previous']} aria-controls="zaions-products" onClick={() => slides.move(-1)}>
              <Glyph path="M15 5l-7 7 7 7" />
            </button>
            {slides.canPlay ? (
              <button type="button" aria-label={slides.paused ? W['eco.play'] : W['eco.pause']} aria-controls="zaions-products" onClick={slides.toggle}>
                <Glyph path={slides.paused ? 'M8 5.5v13l10.5-6.5z' : 'M9 6v12M15 6v12'} />
              </button>
            ) : null}
            <button type="button" aria-label={W['eco.next']} aria-controls="zaions-products" onClick={() => slides.move(1)}>
              <Glyph path="M9 5l7 7-7 7" />
            </button>
          </div>
        </div>
        <ul className={styles.row} id="zaions-products" ref={rowRef}>
          {FEATURED_PRODUCTS.map((product) => (
            <li key={product.id} className={styles.item}>
              <img src={product.logo} alt="" width={40} height={40} loading="lazy" className={styles.logo} />
              <div>
                <p className={styles.name}>{product.name}</p>
                <p>{product.line}</p>
                <p className={styles.links}>
                  <OwnLink href={product.url}>{fill(W['eco.visit'], {name: product.visitName})}</OwnLink>
                  <Link to={`/ecosystem/${product.id}/`} aria-label={fill(W['eco.detailsOf'], {name: product.name})}>{W['eco.details']}</Link>
                </p>
              </div>
            </li>
          ))}
        </ul>
        <Link className={styles.all} to="/ecosystem/">{W['eco.all']}</Link>
      </div>
    </section>
  );
}
