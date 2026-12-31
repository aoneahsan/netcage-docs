# Packages — NetCage docs

Last Updated: 2026-12-31

Node 26.13.1 LTS (`.nvmrc`, `engines.node >=26.13.1`), Yarn 4.18.1 (`packageManager`), node-modules linker,
`npmMinimalAgeGate: 0`. Upgraded with `npx -y npm-check-updates -u`, latest stable. This file is excluded from the
published site (`docusaurus.config.ts` → docs `exclude`).

| Package | Range | Kind | Purpose |
|---|---|---|---|
| `@docusaurus/core`, `faster`, `plugin-content-docs`, `preset-classic`, `theme-common` | 3.10.2 | runtime | Site generator, Rspack build, docs plugin and theme |
| `@easyops-cn/docusaurus-search-local` | ^0.55.3 | runtime | Offline search |
| `@amplitude/analytics-browser`, `@microsoft/clarity` | ^2.55.2 / ^1.0.2 | runtime | Analytics, on only when the build-time ids are set |
| `@mdx-js/react` | ^3.1.1 | runtime | MDX rendering |
| `@fontsource-variable/noto-sans`, `-arabic`, `-devanagari`, `-jp`, `-sc`, `noto-nastaliq-urdu` | ^5.3.1 / ^5.3.2 | runtime | Self-hosted script fonts, each loaded only by the languages written in it (`plugins/languages.ts`) |
| `clsx` | ^2.1.1 | runtime | Class names |
| `prism-react-renderer` | ^2.4.1 | runtime | Code highlighting themes |
| `react`, `react-dom` | ^19.3.1 | runtime | UI runtime |
| `strata-storage` | 4.0.1 | runtime | The only storage layer |
| `@docusaurus/module-type-aliases`, `@docusaurus/types` | 3.10.2 | dev | Types for `@site/*`, `@theme/*` and the config |
| `@types/react` | ^19.3.4 | dev | React types |
| `@types/react-dom` | ^19.3.0 | dev | React DOM types, for `flushSync` in the navbar menu |
| `typescript` | ~7.1.2 | dev | `yarn typecheck`; no typescript-eslint or Capacitor here, so the fleet's 6.0 pin does not apply |

## 2026-12-31: every package at its latest

- **`package.json`:** 10 updated; majors: `@fontsource-variable/noto-nastaliq-urdu` ^5.3.1 → ^6.0.1, `@fontsource-variable/noto-sans` ^5.3.1 → ^6.0.2, `@fontsource-variable/noto-sans-arabic` ^5.3.1 → ^6.0.1, `@fontsource-variable/noto-sans-devanagari` ^5.3.2 → ^6.0.1, `@fontsource-variable/noto-sans-jp` ^5.3.2 → ^6.0.2, `@fontsource-variable/noto-sans-sc` ^5.3.2 → ^6.0.2, `strata-storage` 4.0.1 → 5.0.1.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- `rtlcss` stays at 4.5: 4.6 silently drops the right-to-left layout in Docusaurus 3.10.
- This section replaces older notes below that say otherwise.

## Notes

- The build runs with `NODE_OPTIONS=--no-experimental-webstorage`: Docusaurus' SSG loads through the `eval` package,
  which copies every global and touches Node 26's disabled `localStorage` (ExperimentalWarning). Re-check on each
  Docusaurus minor; drop the flag when a build without it prints nothing.
- `@docusaurus/tsconfig` was removed: it sets `baseUrl`, which TypeScript 7 removed (TS5102). `tsconfig.json` carries
  its options without `baseUrl`; relative `paths` still resolve.

## History

- 2026-12-23: TypeScript 7.1, Amplitude 2.55 and React types. `yarn dedupe` again removed a second copy of `@types/react`
  that failed `yarn typecheck`.

- 2026-12-22: Ten languages. Added the six Noto fonts. The word splitters come with `@easyops-cn/docusaurus-search-local`
  (`lunr-languages`); which one each language uses is in `src/i18n/locales.ts`.

- 2026-12-07: Updated Amplitude, `strata-storage` and React types. `yarn up -R @types/react` aligned Docusaurus' transitive React types after typecheck exposed incompatible duplicate types. Typecheck and the static build pass. Browser runtime checks were skipped at the owner's request.

- 2026-11-16: Node 26.13.1 pin (`engines.node` was `>=20.0`); Yarn 4.10.3 → 4.18.1, because 4.10.3's built-in
  TypeScript patch fails on TS 7 (`ENOENT … typescript/lib/_tsc.js`). Yarn 4.18 wrote `enableScripts: true` and
  `approvedGitRepositories` into `.yarnrc.yml`. TypeScript 6.0 → 7.0.2, React 19.3.1, Amplitude 2.49.2. `yarn dedupe`
  collapsed a stale `@types/react@*` 19.2.18 entry that clashed with 19.3.0 in `yarn typecheck`. A planted type error
  in `sidebars.ts` fails `yarn typecheck`; the build prints no warning.
