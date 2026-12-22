# netcage-docs — AGENTS.md

> Mirror: `CLAUDE.md` — keep byte-identical except this header block.

**Last Updated:** 2026-12-23

<!-- fleet:node-26-13-1 v1 --> Node 26.13.1 LTS (.nvmrc), packages latest — 2026-11-16

## Upcoming release documentation — 2026-09-11

The Android app is distributed as a signed APK from the NetCage website; no build has reached
Google Play. The website administration is deployed, while this public site keeps its routes and
operational detail private. The white-label guide passed story GATE 4 and its public
deployment was verified on 2026-11-17. The app repository's private task record owns
implementation scope. Update public documentation only from implemented behaviour and GATE 4-approved copy.

The **public** documentation site for NetCage, a per-app Android firewall. Docusaurus 3.10.2, React 19,
TypeScript 7, yarn 4, GitHub Pages. Product guides plus four custom pages (`/apps/`, `/ecosystem/`, `/feed/`, `/sitemap/`).

`README.md` is the working guide — local dev, the front-matter contract, the two content rules. **This file
carries only what a fresh session must hold before its first edit.** Do not restate the README here.

## 🔴 This repo is PUBLIC. The app repo is PRIVATE.

`github.com/aoneahsan/netcage` (the app) and `netcage-web` (the website) are both **private**. This one is
public, and that asymmetry is the standard, not an oversight.

**Nothing from those repos may be copied here** — no secret, no key, no credential, no internal task record,
no owner filesystem path, no private-tooling name. A leak here is public the moment it is pushed.

- Never name the owner's private tooling (the file-storage/email provider) — say "the developer's own file
  storage". `docs/privacy.md` already does; keep it that way.
- Never cite a path inside the app repo (`netcage/docs/…`). Say "the app repo's task record".
- Sweep before every commit: `git ls-files` for `.env`, key/token shapes, `D:/work`, `C:/Users`.
- There is deliberately no `docs/MANUAL-TASKS.md` in this repo. Do not create one — it would ship publicly.

## Single authority for what the app actually does

**The app repo is the source of truth. This site describes it; it never decides it.** Before writing any
claim about behaviour, check it against the app:

| Claim about | Check against |
|---|---|
| A permission and its justification | `netcage` → `config/release-permissions.txt` (18 entries, each with its reason) |
| A UI label, menu path or message | `netcage` → `app/src/main/res/values/strings.xml` — quote it **verbatim** |
| What is collected and shared | `netcage` → `docs/play-store/DATA-SAFETY.md` + `DECLARATIONS.md` (they are a pair) |

🔴 **A menu path invented here is worse than a page that omits it.** (`README.md` states this too.)

### Facts that have already gone stale once — re-check before repeating them

- **There is no AdMob, third-party ad SDK, auction or personal targeting.** The house slot shows only
  approved apps from the developer. Current code may refresh a small public placement configuration and
  shows nothing without a valid live/cached configuration; it does not read an advertising identifier for promotion.
  Removed 2026-08-27. On 2026-08-28 four lines in `docs/privacy.md`, one in `docs/for-agents.md`
  and one in `docs/how-it-works.md` were still describing the removed world — including an
  *"Ad privacy options"* Settings control that exists in no build. Fixed; do not reintroduce the old AdMob world.
  ⚠️ The advertising **ID** is still read, by Firebase Analytics, for **analytics only** — `privacy.md`
  lines about that are correct and must stay.
- **`netcage-ai` was deleted.** `netcage` is the only Firebase project. Zero references belong here.
- **Sign-in is Google-only**, through Credential Manager. No password, no email sign-up.
- **Push is receive-only** — the app subscribes and routes taps; it sends nothing.
- **The root engine has never run on rooted hardware.** It ships opt-in and labelled experimental, and every
  page that mentions it must keep saying so.
- **Never frame NetCage as an ad blocker or content blocker** — Play's Device and Network Abuse policy. It
  does no domain, hosts, DNS or content filtering. `docs/for-agents.md` holds the correction table.

## What the build holds (`plugins/seo-contract.mts`, the last step of `yarn build`)

It reads the built HTML and fails on: a title over 70 characters or repeated, a repeated or missing description, a
canonical that is not the page's own slashed address, `noindex`, a missing Person, Organization, WebSite or app node,
offers that differ from the three plans, FAQPage words a reader cannot see, "More from Zaions" missing, reordered or
not followed, a home page short of its standard, a comparison or licence page sharing over 20% of its text with another
page, a sitemap address that is not a page or has fewer than two links from other pages' text, a removed address that no
longer forwards, and a private path. A new page must be linked from two pages besides `/sitemap/`.

- **`trailingSlash: true`.** Every page is `<route>/index.html`; the sitemap, feed, `llms.txt` and canonicals use `/x/`.
- **Publisher data** is `src/data/publisher.ts`. **Plans** are `src/data/plans.ts`, copied from the live pricing page
  with the date read; the table on `/plans-and-family/` and every page's offers come from it. Change both together.
- **A release** changes the changelog, `CURRENT_VERSION` in `src/data/publisher.ts` and the first home-page question.
- **"More from Zaions"** is `src/data/ecosystem.json`: names, links and order from the product roster, each line written
  for this site only. The band sits above the footer of every page (`src/theme/Footer`); `/ecosystem/` lists them all, and
  `plugins/ecosystem-pages` builds `/ecosystem/<id>/` from `src/content/ecosystem/<id>.json`: words for this site only.
- **Tag pages are off.** Front-matter `tags` stay for the site index; `plugins/removed-paths` forwards the old
  `/tags/…` addresses. Drop a page later → add its address to `removed-paths.json`.
- **`last_update.date`** in front matter changes only when that page's words change.
- **The "Last updated" line** (`src/theme/LastUpdated`) is ejected so the browser never loads `Intl` for it: the build writes
  the twelve month forms (`shortDates` in `docusaurus.config.ts`). After a theme update, re-diff it against the theme's own file.

## Three mechanisms that do not defend themselves

1. 🔴 **`FAQPage` JSON-LD is HAND-MAINTAINED, not generated** (`docs/faq.md`, `docs/index.md`,
   `docs/white-label/faq.md`, in `<head>`). Editing an answer does **not** update it; the build then fails. Change an answer → change its `text` in the same commit.
   Its comment used to claim the two "cannot disagree"; they did — three answers were truncated
   mid-sentence at a markdown line break and one carried raw `**`. Keep every `text` plain prose.
2. **Outbound-link policy lives in `src/lib/linkPolicy.ts`**, applied to every markdown link by
   `src/theme/MDXComponents.tsx`. Links leaving this origin open in a new tab; only the owner's own
   products and profiles are do-follow. It is a host **and path** question — `github.com/aoneahsan/*` is
   his, the rest of `github.com` is not. A React page outside MDX applies it by hand (`src/pages/sitemap.tsx`).
   Every link that opens a new tab also carries the visually hidden "(opens in a new tab)"
   (`src/components/NewTabHint.tsx`, the same words as the website); the theme's own external-link icon
   (`src/theme/Icon/ExternalLink`) and "Edit this page" (`src/theme/EditThisPage`) are ejected only to carry
   it. A hand-built outbound link that leaves it out is the regression to look for: on 2026-11-07 the built
   site had 456 `target=_blank` links and 456 hints.
3. 🔴 **Search is ejected so the query stays out of URLs, titles and recordings** (2026-11-08; analytics law: no
   free text in any payload). `src/theme/SearchBar/` and `src/theme/SearchPage/` (`SearchPage.jsx`,
   `useSearchQuery.js`) are ejected from `@easyops-cn/docusaurus-search-local` 0.55.3; templates, styles, worker
   and helpers still come from the package. "See all results" opens `/search/` with the query in history state,
   never `?q=`; results open without `?_highlight=` (`highlightSearchTermsOnTargetPage: false`); the tab title
   stays "Search the documentation", because GA4 sends the title as `page_title`; the navbar search and the
   search page body carry `data-clarity-mask="true"`; Amplitude counts a page only when the path changes. On
   every update of that package, re-diff each ejected file against the file named in its header, rebuild, and
   grep `build/assets/js` for `_highlight`, `search/?` and `?q=`: all three must come back empty.

## Domain and deploy

`netcage-docs.aoneahsan.com`, pinned by `static/CNAME`; `url`/`baseUrl` in `docusaurus.config.ts` match it.
Derived from the product site `netcage.aoneahsan.com` per the fleet `<sub>-docs.<base>.<tld>` rule.

**The site is LIVE** on that domain since 2026-08-31, with a valid certificate and Pages
**enforce-HTTPS** on. `aoneahsan.github.io/netcage-docs/` answers **301** to the custom domain, so no
duplicate copy is indexable.

**Analytics are wired** (2026-09-05). Three destinations, matching the fleet standard: GA4,
Amplitude and Clarity, all in `src/clientModules/telemetry.ts` and started by `afterQuietStart` (2026-12-22): at the first
touch, key or scroll, or 8 seconds after load. The `gtag` preset option stays off. Every id arrives
as a build-time `customField` from the build environment; a deploy build exports them with
`gh variable get <NAME>` (repository variables, no workflow runs) — they are public identifiers by design, but this repo is public, so they still never
sit in source. A missing id switches that
destination off and costs the reader zero bytes; with none set this module does nothing at all.

🔴 **Amplitude holds a PROMISE, not a boolean.** `init()` resolves asynchronously, so a ready
*flag* is still `false` when the first route update fires — and that is the one page view every visitor
generates. Measured here on 2026-09-05: GA4 and Clarity both landed on a live page load while Amplitude
landed **nothing**, then **two** once the promise was held and the early view queued behind it.
Collection here is disclosed in `docs/privacy.md` → "What does this documentation site collect?" and, since
2026-11-08, in the website's binding policy (`netcage-web` keys `privacy.docsSiteHeading` / `privacy.docsSiteBody`).
If this module gains or loses a destination, both move in the same task: no test sees across the two builds.
The first visit shows the quiet told-once bar (`src/components/FirstVisitNotice`, mounted by `src/theme/Root.tsx`):
`role="status"`, never a dialog, marked seen through strata-storage the moment it shows (`src/lib/storage.ts`, the one
thing here that touches web storage), gone after 10 seconds unless hovered or focused.

🔴 **`i18n.defaultLocale` is `en-GB`, and it is a DATE setting as much as a language one.** That tag
is what Docusaurus hands `Intl`, so a bare `en` resolved to US conventions and every page footer read
*"Sep 5, 2026"* until 2026-09-05 — on a site whose Story Bible has specified `en-GB` since GATE 1. It also
reaches `<html lang>`.

## Ten languages (2026-12-22)

English (`en-GB`, at the root) and nine more under `/<locale>/`: zh-Hans, hi, es, ar, fr, pt-BR, ru, ja, ur. The one list is
`src/i18n/locales.ts`, with each language's direction, date format and search splitters.

- **Where words live.** Guides: `docs/` and `i18n/<locale>/docusaurus-plugin-content-docs/current/`. Page and band words:
  `src/words/<locale>/*.json`. Theme strings: `i18n/<locale>/code.json`. English is the source of all of them.
- **A change to an English page changes all ten in the same commit.** `yarn words` fails on a missing file, key, heading,
  link, code block, table row or placeholder; the build runs it first.
- 🔴 **App labels and menu paths repeat the app's own label in that language**, never a translation of the English one.
- **Each language is a build process of its own** (`plugins/build-locales.mts`), because the search plugin sets its word
  splitting up once per process. It waits for free memory. One language: `node plugins/build-locales.mts ja`.
- Commit a new language's files before building it: Docusaurus warns about untracked pages, and a warning fails the build.
- The script fonts are self-hosted, and only a page in that language asks for them (`plugins/languages.ts`).

Deploy is **by hand, GitHub Pages only, never Firebase**; this repo has no GitHub Actions (owner,
2026-10-31). Build locally with the three ids in the environment, then publish `build/` as the orphan
`gh-pages` branch from a worktree outside the repo; Pages serves that branch (`build_type: legacy`,
switched 2026-11-06). Prove each deploy by the live `last-modified` and the new bundle hash. There is no
`deploy` script in `package.json` on purpose: `docusaurus deploy` would rebuild its own way and give the
site a second path.

## Gates

`yarn typecheck && yarn build` — **zero warnings**. The build **is** the link checker:
`onBrokenLinks`, `onBrokenAnchors`, `onDuplicateRoutes` and both markdown hooks are all `'throw'`.
`yarn serve` afterwards to check the real build (port 5906, registered; `yarn start` uses it too). Test light + dark and 320→1920.

The `site-index` plugin fails closed — it throws when the page or release list is empty, so a generator that
silently emits nothing cannot pass.

🔴 **Sweep before every commit** — this repository is public:
`git ls-files | grep -iE '(^|/)\.env$|secret|credential|token|\.pem$|\.jks$|\.keystore$|\.p8'` must come
back empty, and no diff may carry a local filesystem path or the name of a private tool.

## Git

Remote **`o`**, branch `main`, **direct push — no PRs** (own project). ONE commit per prompt; explicit paths,
never `add -A`; never stash. Before the first edit: `git fetch o main`, `git status --short`,
`git rev-list --left-right --count o/main...HEAD` (expect two zeros). After: stage → commit → fetch → merge
if behind → push → re-check two zeros.

⚠️ A direct push here can **silently bypass** the repo's review ruleset via the Repository-admin role with no
flag passed. Read the push output and quote `Bypassed rule violations` when it appears — never report it as a
clean push. Never `--force`, never `--admin`.

## Fixed paths

Working guide `README.md` · contribution rules `CONTRIBUTING.md` and `LICENSE` (all rights reserved, owner
decision 2026-11-06) · content `docs/*.md` ·
custom pages `src/pages/` · generators `plugins/site-index/`, `plugins/removed-paths/` · search record
`docs/search-consoles/fix-log.md` (not published on the site) · crawler surfaces `static/robots.txt`,
`static/llms.txt`, `static/CNAME`.

## Links

| | |
|---|---|
| This site | **https://netcage-docs.aoneahsan.com — LIVE** |
| Product site | **https://netcage.aoneahsan.com — LIVE** |
| App repo | `github.com/aoneahsan/netcage` — **PRIVATE**, do not link it from these pages |
| This repo | `github.com/aoneahsan/netcage-docs` — public |

**Site verification:** The site went live on 2026-08-31 and was verified
over its real domain that day: 16 sitemap URLs all 200, plus `robots.txt`, `llms.txt`, `/sitemap` and
`/feed`, and a 64-combination browser pass that found and fixed one real defect (a wide table scrolling
the whole page sideways at 320 px). The 2026-09-05 content pass adds the Cage Packs page, taking the
sitemap to 17, confirmed 200 after the Pages run. The licence decision that used to sit on this line
landed on 2026-11-06 (all rights reserved), and the analytics wiring on 2026-09-05.

| Context budget | Value |
|---|---|
| Last optimized | 2026-11-16 |
| Next routine optimization eligible | 2026-12-16 |
| Guide bytes | 14,744 B |
| Covered subtree | `netcage-docs/` repo root |
| Method | Already inside cap; the superseded 10-day cadence line replaced by this row, its verification prose kept inline. No content moved |
| Fleet record | the workspace context-budget tracker (see the `netcage-root` umbrella guide) |

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
| 2026-12-21 | "DEPLOY THE ABOUT-DEVELOPER PAGES AS EACH FINISHES, I APPROVE" | The `/about-developer` pages (website and docs) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, #5), from `docs/OWNER-VISION.md` and the dated project history | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
