import {PLANS} from './plans';

/**
 * Who publishes these docs and the app they describe, as one JSON-LD graph in every page's head.
 * The `@id`s are the ones every Zaions site uses, so a search engine joins them into one person, one
 * company and one app. The NetCage website carries the same three nodes; the profiles match the list
 * on aoneahsan.com.
 */
export const SITE_URL = 'https://netcage-docs.aoneahsan.com';
const APP = 'https://netcage.aoneahsan.com';
export const PERSON_ID = 'https://aoneahsan.com/#person';
const ORGANIZATION_ID = 'https://zaions.com/#organization';
const SOFTWARE_ID = `${APP}/#software`;

/** NetCage on its maker's own site, linked from the footer of every page. */
export const PROJECT_PAGE_URL = 'https://aoneahsan.com/projects/com.aoneahsan.netcage';

/** The release these docs describe. `plugins/seo-contract.mts` holds it to the newest dated changelog heading. */
const CURRENT_VERSION = '1.13.0';

const offers = PLANS.map((plan) => ({
  '@type': 'Offer',
  name: plan.name,
  price: plan.monthly,
  priceCurrency: 'USD',
  url: `${APP}/pricing`,
  ...(plan.monthly === 0
    ? {}
    : {
        priceSpecification: {
          '@type': 'UnitPriceSpecification',
          price: plan.monthly,
          priceCurrency: 'USD',
          unitCode: 'MON',
          ...(plan.perPerson ? {referenceQuantity: {'@type': 'QuantitativeValue', value: 1, unitText: 'seat'}} : {}),
        },
      }),
}));

/**
 * The person, the company, this site and the app.
 *
 * @param description - the site's one product description, shared with the default meta description
 * @param languages - every language the site is written in
 */
export function publisherGraph(description: string, languages: readonly string[]): object {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Ahsan Mahmood',
        alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
        url: 'https://aoneahsan.com',
        jobTitle: 'Founder and developer, Zaions',
        worksFor: {'@id': ORGANIZATION_ID},
        sameAs: [
          'https://aoneahsan.com',
          'https://zaions.com',
          'https://github.com/aoneahsan',
          'https://www.linkedin.com/in/aoneahsan',
          'https://www.npmjs.com/~aoneahsan',
          'https://www.upwork.com/freelancers/aoneahsan',
          'https://orcid.org/0009-0006-2311-8687',
        ],
      },
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: 'Zaions',
        alternateName: ['Zaions products', 'Zaions projects'],
        url: 'https://zaions.com',
        logo: 'https://zaions.com/assets/logos/zaions-mark.png',
        founder: {'@id': PERSON_ID},
        sameAs: ['https://zaions.com', 'https://github.com/aoneahsan'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'NetCage documentation',
        url: `${SITE_URL}/`,
        inLanguage: languages,
        about: {'@id': SOFTWARE_ID},
        author: {'@id': PERSON_ID},
        publisher: {'@id': ORGANIZATION_ID},
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SOFTWARE_ID,
        name: 'NetCage',
        url: `${APP}/`,
        description,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Android 8.0+',
        softwareVersion: CURRENT_VERSION,
        downloadUrl: `${APP}/download`,
        author: {'@id': PERSON_ID},
        publisher: {'@id': ORGANIZATION_ID},
        sameAs: [`${SITE_URL}/`, PROJECT_PAGE_URL],
        offers,
      },
    ],
  };
}
