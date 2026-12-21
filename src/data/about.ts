/**
 * `/about-developer/`: its head, its sitemap date, and NetCage's dated history, oldest first.
 *
 * 🔴 A row joins only with a date read from a commit, a recorded decision or the release record;
 * one nobody can date stays out. The website's page lists the same dates in its own words. Where
 * each date was read is the comment above its row.
 */
export const ABOUT_PAGE = {
  title: 'About the developer: Ahsan Mahmood',
  description:
    'Why Ahsan Mahmood built NetCage, the per-app firewall for Android, with its dated history from the first commit to the signed APK, and how it is made.',
  /** When this page's words last changed; its `<lastmod>`. */
  lastmod: '2026-12-21',
} as const;

export interface JourneyStep {
  readonly date: string;
  readonly event: string;
  readonly source: string;
}

const APP = 'App repository';
const WEB = 'Website repository';
const DOCS = 'This repository';
const DECISION = 'Recorded decision';
const RELEASE = 'Release record';

export const JOURNEY: readonly JourneyStep[] = [
  // app 66fc06c, the first commit
  {date: '2026-08-24', event: 'The app repository starts with a specification and a build plan.', source: APP},
  // app 73b85d0, Phases 1-4
  {date: '2026-08-25', event: 'The tunnel engine works: caged apps are routed into it and refused, with profiles and schedules on top.', source: APP},
  // netcage-docs 88c5e27
  {date: '2026-08-27', event: 'First commit of this documentation site.', source: DOCS},
  // netcage-web 5fd0097 and ce957aa
  {date: '2026-08-28', event: 'The website goes live at netcage.aoneahsan.com with its privacy policy and terms.', source: WEB},
  // netcage-docs 616ce54, measured on the live site
  {date: '2026-08-31', event: 'This site goes live at netcage-docs.aoneahsan.com.', source: DOCS},
  // app 25522cc, reset to 1.0.0 / versionCode 1
  {date: '2026-08-31', event: 'Versions restart at 1.0.0, so no earlier test build reads as a release.', source: APP},
  // the owner vision record, 2026-11-07
  {date: '2026-11-07', event: 'Ahsan records the vision behind NetCage.', source: DECISION},
  // app e7d89cb, the signed website APK and Kotlin decision
  {date: '2026-11-12', event: 'NetCage stays native Kotlin and is distributed as a signed APK from the website, not Google Play.', source: DECISION},
  // the website's release list, corrected 2026-12-07
  {date: '2026-11-17', event: '1.4.0, the first public release, at the website’s download page.', source: RELEASE},
  // app 28ebc6e, proven on a phone
  {date: '2026-11-20', event: 'Wording fixes start arriving as signed files, first proven on a phone.', source: APP},
  // the website's release list; app db9b82d
  {date: '2026-11-23', event: '1.5.0: two-step sign-in and single-use recovery codes.', source: RELEASE},
  // the website's release list; app 1a9941e
  {date: '2026-12-07', event: '1.6.0: the Uncaged filter, caged-app reminders, and setup that remembers permission choices.', source: RELEASE},
];
