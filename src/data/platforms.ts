/**
 * Every place NetCage is released — the ONLY place a store or surface URL lives in this docs site
 * (standard aoneahsan-cccs-platform-links). Each surface passed its release proof on `verified`:
 * the website and this site answered 200. The Android app is not on Google Play yet, so no store link is listed.
 */
export type PlatformId = 'apk' | 'web' | 'docs';

export interface Platform {
  id: PlatformId;
  /** Store or surface name (a proper name, not copy). */
  name: string;
  href: string;
  /** What this surface is for, in NetCage's words. */
  title: string;
  text: string;
  cta: string;
  primary?: boolean;
  verified: string;
}

/** The day this page's own words last changed. */
const COPY_CHANGED = '2026-12-20';

export const PLATFORMS: readonly Platform[] = [
  {id: 'apk', name: 'NetCage for Android', href: 'https://netcage.aoneahsan.com/download', title: 'The Android app', text: 'The firewall itself, for Android 8.0 or newer. It needs no root and no account. Compare the file’s SHA-256 with the one on the website before you open it.', cta: 'Download for Android', primary: true, verified: '2026-11-20'},
  {id: 'web', name: 'NetCage website', href: 'https://netcage.aoneahsan.com', title: 'The website', text: 'What the app does, the current checksum, prices for Plus and Family, and your account page if you use backup.', cta: 'Open the website', verified: '2026-11-20'},
  {id: 'docs', name: 'Documentation', href: 'https://netcage-docs.aoneahsan.com', title: 'These docs', text: 'Setup, every screen of the app, what leaves the phone, and what a per-app firewall can’t stop.', cta: 'Read the docs', verified: '2026-11-20'},
];

export const APPS_PAGE = {
  title: 'Get NetCage',
  description: 'Where to get the NetCage Android app, its website and its documentation, with what each one is for.',
  lead: 'NetCage for Android is a signed APK on its own website. It isn’t on Google Play yet, so the website is also where its updates come from.',
} as const;

/** This site is the docs surface. */
export const CURRENT_SURFACE: PlatformId = 'docs';
export const OTHER_PLATFORMS: readonly Platform[] = PLATFORMS.filter((platform) => platform.id !== CURRENT_SURFACE);
export const PRIMARY_PLATFORM: Platform = PLATFORMS.find((platform) => platform.primary) ?? PLATFORMS[0];
export function platformHref(id: PlatformId): string {
  const found = PLATFORMS.find((platform) => platform.id === id);
  if (!found) throw new Error(`Unknown platform: ${id}`);
  return found.href;
}
/** `/apps` changes only when this list or its words do: its sitemap date is the newest of those dates. */
export const APPS_LASTMOD: string = [COPY_CHANGED, ...PLATFORMS.map((platform) => platform.verified)].sort().at(-1) ?? COPY_CHANGED;
