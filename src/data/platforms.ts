/**
 * Every place NetCage is released — the ONLY place a store or surface URL lives in this docs site
 * (standard aoneahsan-cccs-platform-links). Each surface passed its release proof on `verified`:
 * the website and this site answered 200. The Android app is not on Google Play, so no store link is listed.
 * Names and words: `surface.<id>` in `site.json` and `apps.<id>.*` in `lists.json`, in `src/words/<locale>/`.
 */
export type PlatformId = 'apk' | 'web' | 'docs';

export interface Platform {
  readonly id: PlatformId;
  readonly href: string;
  readonly primary?: boolean;
  readonly verified: string;
}

/** The day the words of `/apps` last changed. */
const COPY_CHANGED = '2026-12-22';

export const PLATFORMS: readonly Platform[] = [
  {id: 'apk', href: 'https://netcage.aoneahsan.com/download', primary: true, verified: '2026-11-20'},
  {id: 'web', href: 'https://netcage.aoneahsan.com', verified: '2026-11-20'},
  {id: 'docs', href: 'https://netcage-docs.aoneahsan.com', verified: '2026-11-20'},
];

/** This site is the docs surface. */
export const CURRENT_SURFACE: PlatformId = 'docs';
export const OTHER_PLATFORMS: readonly Platform[] = PLATFORMS.filter((platform) => platform.id !== CURRENT_SURFACE);
/** `/apps` changes only when this list or its words do: its sitemap date is the newest of those dates. */
export const APPS_LASTMOD: string = [COPY_CHANGED, ...PLATFORMS.map((platform) => platform.verified)].sort().at(-1) ?? COPY_CHANGED;
