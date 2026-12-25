import { chars, removeAccents } from './chars.ts'

// An acronym, a word that may start in upper case, or a run in a script without case.
// Digits belong to the word before them, so `utf8` stays whole.
const WORD =
  /\p{Lu}[\p{Lu}\p{N}]*(?![\p{Ll}\p{N}])|\p{Lu}?[\p{Ll}\p{M}\p{N}]+|[\p{Lo}\p{Lm}\p{Lt}\p{M}]+/gu

/** Splits names and sentences into words: `XMLHttpRequest2` gives `XML`, `Http`, `Request2`. */
export function splitWords(text: string): string[] {
  return text.normalize('NFC').replace(/['’]/g, '').match(WORD) ?? []
}

/** `user first-name` becomes `userFirstName`. */
export function toCamelCase(text: string): string {
  return toLowerCaseFirst(toPascalCase(text))
}

/** `user first-name` becomes `UserFirstName`. */
export function toPascalCase(text: string): string {
  return splitWords(text).map(capitalize).join('')
}

/** `userFirstName` becomes `user_first_name`. */
export function toSnakeCase(text: string): string {
  return splitWords(text).join('_').toLowerCase()
}

/** `userFirstName` becomes `user-first-name`. */
export function toKebabCase(text: string): string {
  return splitWords(text).join('-').toLowerCase()
}

/** `userFirstName` becomes `USER_FIRST_NAME`. */
export function toConstantCase(text: string): string {
  return splitWords(text).join('_').toUpperCase()
}

/** `the old MAN` becomes `The Old Man`. */
export function toTitleCase(text: string): string {
  return text.toLowerCase().replace(/(?<=^|\s)\S/gu, (char) => char.toUpperCase())
}

/** Makes text safe for a web address: `¿Qué pasó en Baní?` becomes `que-paso-en-bani`. */
export function slugify(text: string): string {
  return removeAccents(text)
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^\p{L}\p{N}]+/gu, '-')
    .replace(/^-|-$/g, '')
}

/** Makes the first letter upper case and the rest lower case. */
export function capitalize(text: string): string {
  return toUpperCaseFirst(text.toLowerCase())
}

/** Makes the first letter upper case and leaves the rest alone. */
export function toUpperCaseFirst(text: string): string {
  const first = chars(text)[0] ?? ''
  return first.toUpperCase() + text.slice(first.length)
}

/** Makes the first letter lower case and leaves the rest alone. */
export function toLowerCaseFirst(text: string): string {
  const first = chars(text)[0] ?? ''
  return first.toLowerCase() + text.slice(first.length)
}
