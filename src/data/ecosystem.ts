import W from '@words/ecosystem.json';
import roster from './ecosystem.json';

/**
 * Every other Zaions product, as this site shows it. Name, address and logo are vendored from the
 * central product roster (`vendoredOn` in the JSON); each `kind` and `line` is in the words files of the
 * page's language, written for these docs and used on no other site.
 */
export interface EcosystemProduct {
  readonly id: string;
  readonly name: string;
  readonly kind: string;
  readonly url: string;
  readonly docsUrl: string | null;
  readonly logo: string;
  /** The name after "Visit": a person's site is visited by its address. */
  readonly visitName: string;
  /** Its place in the owner's list of main products; `null` for those only `/ecosystem/` shows. */
  readonly mainOrder: number | null;
  readonly line: string;
}

/** The day each product's page was read against the product's own site. */
export const PAGES_CHECKED_ON: string = roster.pagesCheckedOn;

/** 🔴 A product never advertises itself: it is absent from the JSON and filtered again here. */
const CURRENT_PRODUCT = 'netcage';

/** The words gate proves every product has both, in every language. */
const word = (key: string): string => (W as Readonly<Record<string, string>>)[key] ?? '';

export const ECOSYSTEM_PRODUCTS: readonly EcosystemProduct[] = roster.products
  .filter((product) => product.id !== CURRENT_PRODUCT)
  .map((product) => ({...product, kind: word(`kind.${product.kind}`), line: word(`line.${product.id}`)}));

/** The band above the footer: the main products, in the owner's order, as the JSON has them. */
export const FEATURED_PRODUCTS: readonly EcosystemProduct[] = ECOSYSTEM_PRODUCTS.filter(
  (product) => product.mainOrder !== null,
);
