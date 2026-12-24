/**
 * NetCage's plans, as the pricing page sells them (https://netcage.aoneahsan.com/pricing, read on
 * `PLANS_READ_ON`). The table on `/plans-and-family/` and the offers in every page's structured data
 * both come from here, so the two cannot disagree. A price or limit that changes on the website is
 * copied here in the same task, with the new date.
 */
export interface Plan {
  readonly name: string;
  /** How many people one plan covers: fewest and most. */
  readonly people: readonly [number, number];
  /** US dollars a month; for Family, for each person. */
  readonly monthly: number;
  /** US dollars a year; for Family, for each person. */
  readonly yearly: number;
  readonly perPerson: boolean;
  readonly backupVersions: number;
  readonly customIcons: number;
  /** `null` when there is no limit. */
  readonly publishedPacks: number | null;
  /** SMS kept on the account, newest first. */
  readonly messages: number;
  readonly questionsPerDay: number;
}

/** The day the pricing page was read. */
export const PLANS_READ_ON = '2026-12-20';

export const PLANS: readonly Plan[] = [
  {name: 'Free', people: [1, 1], monthly: 0, yearly: 0, perPerson: false, backupVersions: 30, customIcons: 30, publishedPacks: 30, messages: 1000, questionsPerDay: 10},
  {name: 'Plus', people: [1, 1], monthly: 9.99, yearly: 99.9, perPerson: false, backupVersions: 365, customIcons: 300, publishedPacks: null, messages: 10000, questionsPerDay: 40},
  {name: 'Family', people: [3, 5], monthly: 8.99, yearly: 89.9, perPerson: true, backupVersions: 500, customIcons: 500, publishedPacks: null, messages: 10000, questionsPerDay: 50},
];
