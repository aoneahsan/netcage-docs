import {realpathSync} from 'node:fs';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {currentLocale} from '../src/i18n/node-words';
import {wordsDir} from '../src/i18n/read-words.mts';

/** Gives a page the words and the letters of the language being built, and of no other: `@words` and `@script`. */
export default function languages({siteDir}: LoadContext): Plugin {
  const words = wordsDir(siteDir, currentLocale());
  return {
    name: 'languages',
    getPathsToWatch: () => [`${words}/*.json`],
    configureWebpack: () => ({
      resolve: {
        alias: {
          '@words': words,
          '@script': path.join(siteDir, 'src', 'css', 'scripts', currentLocale()),
          // Hindi's search would carry a Thai dictionary: see the file.
          [`${realpathSync(path.join(siteDir, 'node_modules', 'lunr-languages', 'wordcut.js'))}$`]: path.join(siteDir, 'src', 'lib', 'noWordcut.ts'),
        },
      },
    }),
  };
}
