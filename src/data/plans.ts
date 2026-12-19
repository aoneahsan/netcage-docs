/**
 * NetCage's plans, as the pricing page sells them (https://netcage.aoneahsan.com/pricing, read on
 * `PLANS_READ_ON`). The table on `/plans-and-family/` and the offers in every page's structured data
 * both come from here, so the two cannot disagree. A price or limit that changes on the website is
 * copied here in the same task, with the new date.
 */
export interface Plan {
  readonly name: string;
  readonly people: string;
  /** US dollars a month; for Family, for each person. */
  readonly monthly: number;
  /** US dollars a year; for Family, for each person. */
  readonly yearly: number;
  readonly perPerson: boolean;
  readonly backupVersions: number;
  readonly customIcons: number;
  readonly publishedPacks: string;
  readonly questionsPerDay: number;
}

export const PLANS_READ_ON = '2026-12-20';

export const PLANS: readonly Plan[] = [
  {name: 'Free', people: '1', monthly: 0, yearly: 0, perPerson: false, backupVersions: 30, customIcons: 30, publishedPacks: '30', questionsPerDay: 10},
  {name: 'Plus', people: '1', monthly: 9.99, yearly: 99.9, perPerson: false, backupVersions: 365, customIcons: 300, publishedPacks: 'No limit', questionsPerDay: 40},
  {name: 'Family', people: '3 to 5', monthly: 8.99, yearly: 89.9, perPerson: true, backupVersions: 500, customIcons: 500, publishedPacks: 'No limit', questionsPerDay: 50},
];
