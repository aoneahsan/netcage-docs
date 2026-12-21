import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';

/** The classic theme's start-up module, as `.docusaurus/client-modules.js` asks for it. */
const STARTUP_MODULE = /theme-classic[\\/]lib[\\/]prism-include-languages(?:\.js)?$/;

/**
 * Loads the code highlighter (Prism and its grammars) only on the pages that show code.
 *
 * The classic theme imports Prism on every page, and building its grammars was about two thirds of the start-up script's
 * time on a slowed phone (207 of 308 ms, 2026-12-22). Two pages here have a code block. The start-up module is swapped
 * for an empty one, and `src/theme/MDXComponents/Code` evaluates the code block the first time a page renders one.
 *
 * That module also added the languages named in `themeConfig.prism.additionalLanguages`. Nothing would add them now, so
 * the build stops if one is named. JSON, the one language these pages use, comes with Prism.
 */
export default function lazyHighlighter(context: LoadContext): Plugin {
  const {prism} = context.siteConfig.themeConfig as {prism?: {additionalLanguages?: string[]}};
  if ((prism?.additionalLanguages ?? []).length > 0) {
    throw new Error(
      'lazy-highlighter: themeConfig.prism.additionalLanguages is set, but nothing loads those languages. ' +
        'Register them in src/theme/MDXComponents/Code before the code block loads.',
    );
  }
  return {
    name: 'lazy-highlighter',
    configureWebpack(_config, _isServer, {currentBundler}) {
      const empty = path.join(context.siteDir, 'plugins', 'empty-start-module.ts');
      return {plugins: [new currentBundler.instance.NormalModuleReplacementPlugin(STARTUP_MODULE, empty)]};
    },
  };
}
