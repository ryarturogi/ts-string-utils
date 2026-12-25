/** Lists the words in a text, without punctuation. Works in languages without spaces. */
export function getWords(text: string, locale?: string): string[] {
  const segmenter = new Intl.Segmenter(locale, { granularity: 'word' })
  return Array.from(segmenter.segment(text))
    .filter((part) => part.isWordLike)
    .map((part) => part.segment)
}

/** Counts the words in a text. */
export function countWords(text: string, locale?: string): number {
  return getWords(text, locale).length
}

/** The longest word, or `''` when there are none. The first one wins a tie. */
export function getLongestWord(text: string, locale?: string): string {
  return getWords(text, locale).reduce(
    (best, word) => (word.length > best.length ? word : best),
    '',
  )
}

/** The shortest word, or `''` when there are none. The first one wins a tie. */
export function getShortestWord(text: string, locale?: string): string {
  const words = getWords(text, locale)
  return words.reduce((best, word) => (word.length < best.length ? word : best), words[0] ?? '')
}

/** Replaces whole words, whatever their case: `cat` does not touch `category`. */
export function replaceWords(text: string, words: Readonly<Record<string, string>>): string {
  const replacements = new Map(
    Object.entries(words).map(([word, next]) => [word.toLowerCase(), next]),
  )
  return text.replace(
    new RegExp(wholeWord([...replacements.keys()]), 'giu'),
    (match) => replacements.get(match.toLowerCase()) ?? match,
  )
}

/** Removes whole words, whatever their case, and the space they leave. */
export function removeWords(text: string, words: readonly string[]): string {
  const several = new RegExp(`\\s*(?:${wholeWord(words)}\\s*)+`, 'giu')
  return text.replace(several, ' ').trim()
}

/** Replaces every key with its value in one pass, so a replacement is never replaced again. */
export function replaceMultiple(
  text: string,
  replacements: Readonly<Record<string, string>>,
): string {
  const pattern = anyOf(Object.keys(replacements))
  return text.replace(new RegExp(pattern, 'g'), (match) => replacements[match] as string)
}

/**
 * Breaks text into lines of up to `length` characters, between words.
 * A word that is longer than a line gets its own.
 */
export function wrapString(text: string, length: number, lineBreak = '\n'): string {
  const lines: string[] = []
  for (const word of text.split(' ')) {
    const line = lines.at(-1)
    if (line !== undefined && line.length + 1 + word.length <= length) {
      lines[lines.length - 1] = `${line} ${word}`
    } else {
      lines.push(word)
    }
  }
  return lines.join(lineBreak)
}

/** A pattern for any of the texts, longest first. With no texts it matches nothing. */
function anyOf(texts: readonly string[]): string {
  const escaped = texts
    .filter((text) => text !== '')
    .sort((a, b) => b.length - a.length)
    .map((text) => text.replace(/[\\^$.*+?()[\]{}|/]/g, '\\$&'))
  return escaped.length > 0 ? `(?:${escaped.join('|')})` : '(?!)'
}

function wholeWord(words: readonly string[]): string {
  const part = '[\\p{L}\\p{M}\\p{N}_]'
  return `(?<!${part})${anyOf(words)}(?!${part})`
}
