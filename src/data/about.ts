/**
 * NetCage's dated history for `/about-developer/`, oldest first. The words of each row are `step.<n>` in
 * `src/words/<locale>/about.json`, and those of its source `source.<source>`.
 *
 * 🔴 A row joins only with a date read from a commit, a recorded decision or the release record;
 * one nobody can date stays out. The website's page lists the same dates in its own words. Where
 * each date was read is the comment above its row.
 */

/** When the page's words last changed; its `<lastmod>`. */
export const ABOUT_LASTMOD = '2026-12-24';

export interface JourneyStep {
  readonly step: `step.${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20}`;
  readonly date: string;
  readonly source: 'source.app' | 'source.web' | 'source.docs' | 'source.decision' | 'source.release';
}

export const JOURNEY: readonly JourneyStep[] = [
  // app 66fc06c, the first commit
  {step: 'step.1', date: '2026-08-24', source: 'source.app'},
  // app 73b85d0, Phases 1-4
  {step: 'step.2', date: '2026-08-25', source: 'source.app'},
  // netcage-docs 88c5e27
  {step: 'step.3', date: '2026-08-27', source: 'source.docs'},
  // netcage-web 5fd0097 and ce957aa
  {step: 'step.4', date: '2026-08-28', source: 'source.web'},
  // netcage-docs 616ce54, measured on the live site
  {step: 'step.5', date: '2026-08-31', source: 'source.docs'},
  // app 25522cc, reset to 1.0.0 / versionCode 1
  {step: 'step.6', date: '2026-08-31', source: 'source.app'},
  // the owner vision record, 2026-11-07
  {step: 'step.7', date: '2026-11-07', source: 'source.decision'},
  // app e7d89cb, the signed website APK and Kotlin decision
  {step: 'step.8', date: '2026-11-12', source: 'source.decision'},
  // the website's release list, corrected 2026-12-07
  {step: 'step.9', date: '2026-11-17', source: 'source.release'},
  // app 28ebc6e, proven on a phone
  {step: 'step.10', date: '2026-11-20', source: 'source.app'},
  // the website's release list; app db9b82d
  {step: 'step.11', date: '2026-11-23', source: 'source.release'},
  // the website's release list; app 1a9941e
  {step: 'step.12', date: '2026-12-07', source: 'source.release'},
  // the website's release list; app 69a9298
  {step: 'step.13', date: '2026-12-24', source: 'source.release'},
  // the website's release list; app 1.8.0
  {step: 'step.14', date: '@@DATE@@', source: 'source.release'},
  // the website's release list; app 1.9.0
  {step: 'step.15', date: '@@DATE_1_9_0@@', source: 'source.release'},
  // the website's release list; app 1.10.0
  {step: 'step.16', date: '@@DATE_1_10_0@@', source: 'source.release'},
  // the website's release list; app 1.11.0
  {step: 'step.17', date: '@@DATE_1_11_0@@', source: 'source.release'},
  // the website's release list; app 1.12.0
  {step: 'step.18', date: '@@DATE_1_12_0@@', source: 'source.release'},
  // the website's release list; app 1.13.0
  {step: 'step.19', date: '@@DATE_1_13_0@@', source: 'source.release'},
  // the website's release list; app 1.14.0
  {step: 'step.20', date: '@@DATE_1_14_0@@', source: 'source.release'},
];
