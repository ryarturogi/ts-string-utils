import { chars } from './chars.ts'

/** Counts how many times a text appears, without overlaps. */
export function countOccurrences(text: string, search: string): number {
  return search === '' ? 0 : text.split(search).length - 1
}

/** Lists every position where a text starts, overlaps included. */
export function findAllIndexes(text: string, search: string): number[] {
  const indexes: number[] = []
  if (search === '') return indexes
  for (let at = text.indexOf(search); at !== -1; at = text.indexOf(search, at + 1)) indexes.push(at)
  return indexes
}

/** The position of the nth appearance, counting from 1 and without overlaps, or `-1`. */
export function getNthIndex(text: string, search: string, n: number): number {
  if (search === '' || n < 1) return -1
  let at = text.indexOf(search)
  for (let count = 1; count < n && at !== -1; count++) at = text.indexOf(search, at + search.length)
  return at
}

/** What comes before the first appearance, or the whole text when there is none. */
export function substringBefore(text: string, search: string): string {
  const at = text.indexOf(search)
  return at === -1 || search === '' ? text : text.slice(0, at)
}

/** What comes after the first appearance, or the whole text when there is none. */
export function substringAfter(text: string, search: string): string {
  const at = text.indexOf(search)
  return at === -1 ? text : text.slice(at + search.length)
}

/** What is between two marks, or `''` when one is missing. */
export function substringBetween(text: string, start: string, end: string): string {
  const from = text.indexOf(start)
  if (from === -1) return ''
  const to = text.indexOf(end, from + start.length)
  return to === -1 ? '' : text.slice(from + start.length, to)
}

/** The longest start that all the texts share. */
export function getCommonPrefix(texts: readonly string[]): string {
  const [first = [], ...rest] = texts.map(chars)
  const end = first.findIndex((char, index) => rest.some((other) => other[index] !== char))
  return (end === -1 ? first : first.slice(0, end)).join('')
}

/** The longest ending that all the texts share. */
export function getCommonSuffix(texts: readonly string[]): string {
  const [first = [], ...rest] = texts.map((text) => chars(text).reverse())
  const end = first.findIndex((char, index) => rest.some((other) => other[index] !== char))
  return (end === -1 ? first : first.slice(0, end)).reverse().join('')
}

/** The longest text that appears inside both. */
export function getLongestCommonSubstring(a: string, b: string): string {
  const [left, right] = [chars(a), chars(b)]
  let best = { end: 0, length: 0 }
  let previous: number[] = []
  left.forEach((char, i) => {
    const current = right.map((other, j) => (char === other ? (previous[j - 1] ?? 0) + 1 : 0))
    for (const length of current) if (length > best.length) best = { end: i + 1, length }
    previous = current
  })
  return left.slice(best.end - best.length, best.end).join('')
}

/** How many characters to add, remove or change to turn one text into the other. */
export function getStringDistance(a: string, b: string): number {
  const [left, right] = [chars(a), chars(b)]
  let previous = [0, ...right.map((_, index) => index + 1)]
  for (const [i, char] of left.entries()) {
    const current = [i + 1]
    for (const [j, other] of right.entries()) {
      const swap = (previous[j] as number) + (char === other ? 0 : 1)
      current.push(Math.min(swap, (previous[j + 1] as number) + 1, (current[j] as number) + 1))
    }
    previous = current
  }
  return previous.at(-1) as number
}

/** Whether the characters appear in order, even with others between them, as in a fuzzy search. */
export function isSubsequence(text: string, search: string): boolean {
  let at = 0
  for (const char of search) {
    const found = text.indexOf(char, at)
    if (found === -1) return false
    at = found + char.length
  }
  return true
}

/** Whether a text is a number written in decimal, with an optional sign and exponent. */
export function isValidNumber(text: string): boolean {
  return /^\s*[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?\s*$/i.test(text)
}
