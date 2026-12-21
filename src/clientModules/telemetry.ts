import siteConfig from '@generated/docusaurus.config';
import {afterQuietStart} from '../lib/quietStart';

/**
 * Analytics for the documentation site.
 *
 * Three destinations: Google Analytics, Amplitude and Microsoft Clarity. Docusaurus's own `gtag` preset option is off:
 * it puts Google's script in every page's head, where it competes with the page while it opens. All three start
 * together through `afterQuietStart`, and page views that happen before then wait for them.
 *
 * 🔴 Every SDK is dynamically imported and gated on its own identifier. A missing identifier is not
 * an error — it is that destination switched off, and it then costs the reader zero bytes rather
 * than downloading a disabled SDK. With none configured this module does nothing at all, which is
 * the state the site shipped in until 2026-09-05.
 *
 * 🔴 The identifiers arrive as build-time `customFields` from the build environment (a deploy build
 * exports them with `gh variable get`; repository variables, no workflow runs). They are public identifiers by design — a GA4 measurement id, an Amplitude API key
 * and a Clarity project id are all readable in any page that loads them — but this repository is
 * public, so they still never sit in source.
 *
 * 🔴 Collection here is disclosed in `docs/privacy.md` under "What does this documentation site
 * collect?". If this file gains or loses a destination, that section moves in the same commit.
 */

interface TelemetryFields {
  readonly googleAnalyticsId?: string;
  readonly amplitudeApiKey?: string;
  readonly clarityProjectId?: string;
}

const fields = (siteConfig.customFields ?? {}) as TelemetryFields;
const googleAnalyticsId = fields.googleAnalyticsId ?? '';
const amplitudeApiKey = fields.amplitudeApiKey ?? '';
const clarityProjectId = fields.clarityProjectId ?? '';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function startGoogleAnalytics(): void {
  if (googleAnalyticsId === '') return;
  window.dataLayer = window.dataLayer ?? [];
  // Google's script reads each command as an `arguments` object; an array is ignored.
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag('js', new Date());
  // `trackPage` sends every view, the first included, so the script sends none of its own.
  window.gtag('config', googleAnalyticsId, {anonymize_ip: true, send_page_view: false});
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAnalyticsId)}`;
  document.head.appendChild(script);
}

async function startAmplitude(): Promise<void> {
  if (amplitudeApiKey === '') return;
  const amplitude = await import('@amplitude/analytics-browser');
  // 🔴 Await the init PROMISE, never just the call. `init()` returns before its destination plugins attach, so any
  // track() in that window is discarded with only a console warning.
  await amplitude.init(amplitudeApiKey, {
    // A docs site reads; it does not need form, element or attribution autocapture, and those read text out of the
    // page. Page views are sent by `trackPage`.
    autocapture: false,
    trackingOptions: {ipAddress: false},
  }).promise;
}

async function startClarity(): Promise<void> {
  if (clarityProjectId === '') return;
  const {default: clarity} = await import('@microsoft/clarity');
  clarity.init(clarityProjectId);
  // Replay analytics is on, with advertising storage denied, as on the product website.
  clarity.consentV2({ad_Storage: 'denied', analytics_Storage: 'granted'});
}

/**
 * 🔴 A PROMISE, not a boolean. A page view sent before a destination is ready waits behind this instead of being
 * dropped, and the first page view is the one every visitor generates.
 */
let ready: Promise<void> | null = null;

function start(): Promise<void> {
  ready ??= new Promise<void>((resolve) => {
    afterQuietStart(() => {
      startGoogleAnalytics();
      // Telemetry never breaks the page it measures.
      void startClarity().catch(() => undefined);
      void startAmplitude()
        .catch(() => undefined)
        .then(resolve);
    });
  });
  return ready;
}

async function trackPage(path: string, title: string): Promise<void> {
  await start();
  window.gtag?.('event', 'page_view', {
    page_location: `${window.location.origin}${path}`,
    page_title: title,
  });
  if (amplitudeApiKey === '') return;
  const amplitude = await import('@amplitude/analytics-browser');
  amplitude.track('page_viewed', {path});
}

/**
 * Docusaurus calls this on every client-side route change, including the first render.
 *
 * The path is sent, never the full URL: this site has no query parameters that carry meaning, and
 * sending the whole location is how a search term or a token ends up in an analytics property.
 *
 * A change that keeps the path is not a new page: the search page writes each keystroke into its
 * history entry's state, and every write arrives here as a route update.
 */
export function onRouteDidUpdate({
  location,
  previousLocation,
}: {
  location: {pathname: string};
  previousLocation: {pathname: string} | null;
}): void {
  if (googleAnalyticsId === '' && amplitudeApiKey === '' && clarityProjectId === '') return;
  if (previousLocation !== null && previousLocation.pathname === location.pathname) return;
  // Docusaurus sets the new page's title one tick after the route changes.
  window.setTimeout(() => {
    void trackPage(location.pathname, document.title).catch(() => undefined);
  }, 0);
}
