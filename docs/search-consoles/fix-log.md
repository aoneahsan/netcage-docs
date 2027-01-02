# Search fix log

Newest first. One entry for each issue. This file is not published on the site.

## 2026-12-20: netcage-docs#1

Live proof for every row: live 2026-12-20. The build contract (`plugins/seo-contract.mts`) holds each one.

| Box | What was wrong | Fix |
|---|---|---|
| 1 and A, home | 300 words that repeated the website | `docs/index.md`: own introduction, Start here, Popular guides, six questions, visible date |
| 2, compare | Eleven pages in one frame, a third of the text shared | `docs/compare/*.md`: who should stay, how to move over, own description; facts and dates of 2026-12-07 untouched |
| 3, white-label | Short pages found on many product sites | `docs/white-label/*.md`: what a buyer prepares, what Google asks, how updates arrive, what a check proves. Kept indexable by the owner's decision, so no `noindex` |
| 4, nine others | Few links, some thin | `docs/plans-and-family.md`, `docs/app-updates.md`, `docs/ask-and-speak.md` extended; the other six already say what no other page does. Every page has two or more links from other pages' text |
| 5, publisher | No `sameAs` | `src/data/publisher.ts`, in `docusaurus.config.ts` → `headTags`: Person, Organization, WebSite and the app with three offers |
| 6, FAQPage | Visible questions without markup | `docs/index.md`, `docs/white-label/faq.md`; `docs/faq.md` had it |
| B, More from Zaions | Absent | `src/components/MoreFromZaions/`, `src/theme/Footer/`, `src/pages/ecosystem.tsx` |

Also changed:

- `docusaurus.config.ts`: `trailingSlash: true`. The slashed form of every address was a 404.
- `plugins/removed-paths/`: 56 tag addresses forward to the page that answers them. One, `/tags/widgets`, was in the report.
- `docs/plans-and-family.md`: said referrals earn Plus. The programme is paused, and the page now says so.
- `src/data/platforms.ts`: `/apps/` said the app was on its way to Google Play. It is a signed APK from the website.

### Pending

- Deploy, then check status, canonical, JSON-LD and sitemap on the live site.
- Request indexing once the live check passes.

### 2026-12-21 · seo-submit · docs

- IndexNow: 41 addresses, 200
- Google sitemap: sc-domain:netcage-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-21 · seo-submit · docs

- IndexNow: 42 addresses, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 660 addresses, 200
- Google sitemap: sc-domain:netcage-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 660 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: failed: fetch failed
- Google sitemap: sc-domain:netcage-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: failed: fetch failed
- Google sitemap: sc-domain:netcage-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 10 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:netcage-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: 50 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2027-01-02 · seo-submit · docs

- IndexNow: 300 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:netcage-docs.aoneahsan.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
