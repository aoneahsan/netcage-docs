/**
 * What the search box loads in place of `lunr-languages/wordcut` in Hindi.
 *
 * The search plugin gives every Indian language a Thai word splitter with its Thai dictionary, hundreds of kilobytes.
 * Hindi puts spaces between its words, and the index and the search box both split it there already; the Hindi module
 * only calls `init()`.
 */
export const init = (): void => {};

/** The text as one piece: nothing asks for more. */
export const cut = (text: string): string => text;
