const SIMPLE = /^[ -~\n\t]*$/
let segmenter: Intl.Segmenter | undefined

/**
 * Splits text into the characters a person sees. An emoji, or a letter with a
 * combining accent, is one character even when it takes several code units.
 */
export function chars(text: string): string[] {
  if (SIMPLE.test(text)) return text.split('')
  segmenter ??= new Intl.Segmenter()
  return Array.from(segmenter.segment(text), (part) => part.segment)
}

/** Reverses text without breaking emoji or accents. */
export function reverse(text: string): string {
  return chars(text).reverse().join('')
}

/** Keeps the first `length` characters and adds `ending` when some were cut. */
export function truncate(text: string, length: number, ending = '...'): string {
  const all = chars(text)
  return all.length > length ? all.slice(0, Math.max(0, length)).join('') + ending : text
}

/** Counts how many times each character appears. */
export function getCharFrequency(text: string): Map<string, number> {
  const counts = new Map<string, number>()
  for (const char of chars(text)) counts.set(char, (counts.get(char) ?? 0) + 1)
  return counts
}

/** Lists the different characters, in order of appearance and without spaces. */
export function getUniqueChars(text: string): string[] {
  return [...new Set(chars(text))].filter((char) => char !== ' ')
}

/** Puts the characters in random order. Pass `random` to make it repeatable. */
export function randomize(text: string, random: () => number = Math.random): string {
  const all = chars(text)
  for (let i = all.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[all[i], all[j]] = [all[j] as string, all[i] as string]
  }
  return all.join('')
}

/** Removes accents: `Baní` becomes `Bani`, and `ñ` becomes `n`. */
export function removeAccents(text: string): string {
  return text.normalize('NFD').replace(/\p{M}/gu, '').normalize('NFC')
}

/** Keeps letters, numbers and white space, in any language. */
export function removeSpecialCharacters(text: string): string {
  return text.replace(/[^\p{L}\p{M}\p{N}\s]/gu, '')
}

const comparable = (text: string): string =>
  removeAccents(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]/gu, '')

/** Whether text reads the same both ways, whatever its case, accents and punctuation. */
export function isPalindrome(text: string): boolean {
  const clean = comparable(text)
  return clean === reverse(clean)
}

/** Whether two texts have the same letters and numbers in a different order. */
export function isAnagram(a: string, b: string): boolean {
  const sorted = (text: string) => chars(comparable(text)).sort().join('')
  return sorted(a) === sorted(b)
}
