import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  capitalize,
  chars,
  getCharFrequency,
  getUniqueChars,
  isAnagram,
  isPalindrome,
  randomize,
  removeAccents,
  removeSpecialCharacters,
  reverse,
  slugify,
  splitWords,
  toCamelCase,
  toConstantCase,
  toKebabCase,
  toLowerCaseFirst,
  toPascalCase,
  toSnakeCase,
  toTitleCase,
  toUpperCaseFirst,
  truncate,
} from '../src/index.ts'

const FAMILY = '👩‍👩‍👧'
const FLAG = '🇩🇴'

describe('characters', () => {
  it('counts what a person sees', () => {
    expect(chars(`a${FAMILY}${FLAG}`)).toEqual(['a', FAMILY, FLAG])
    expect(chars('e\u0301a')).toEqual(['e\u0301', 'a'])
    expect(chars('')).toEqual([])
  })
  it('loses nothing', () => {
    fc.assert(
      fc.property(fc.string({ unit: 'binary' }), (text) => {
        expect(chars(text).join('')).toBe(text)
      }),
    )
  })
  it('reverses and truncates without breaking emoji', () => {
    expect(reverse(`hola ${FLAG}`)).toBe(`${FLAG} aloh`)
    expect(truncate(`${FAMILY}${FLAG}a`, 2)).toBe(`${FAMILY}${FLAG}...`)
    expect(truncate('Hello World', 5, '…')).toBe('Hello…')
    expect(truncate('Hello', 5)).toBe('Hello')
    expect(truncate('Hello', -1)).toBe('...')
  })
  it('counts and lists characters', () => {
    expect([...getCharFrequency('año año')]).toEqual([
      ['a', 2],
      ['ñ', 2],
      ['o', 2],
      [' ', 1],
    ])
    expect(getUniqueChars('a b a')).toEqual(['a', 'b'])
  })
  it('shuffles, and repeats when random does', () => {
    expect(randomize('abc', () => 0)).toBe('bca')
    fc.assert(fc.property(fc.string(), (text) => isAnagram(text, randomize(text))))
  })
  it('cleans text in any language', () => {
    expect(removeAccents('Ñandú, café')).toBe('Nandu, cafe')
    expect(removeSpecialCharacters('¡Ñandú, №1! 東京')).toBe('Ñandú 1 東京')
  })
  it('finds palindromes and anagrams', () => {
    expect(isPalindrome('Sé verlas al revés')).toBe(true)
    expect(isPalindrome('Hola')).toBe(false)
    expect(isAnagram('Roma', '¡Amor!')).toBe(true)
    expect(isAnagram('Roma', 'Ramo s')).toBe(false)
  })
})

describe('case', () => {
  it.each([
    ['XMLHttpRequest2', ['XML', 'Http', 'Request2']],
    ['h3ll0 utf8Decoder', ['h3ll0', 'utf8', 'Decoder']],
    ['user_id', ['user', 'id']],
    ["don't stop", ['dont', 'stop']],
    ['añoNuevo', ['año', 'Nuevo']],
    ['東京 Tower', ['東京', 'Tower']],
    ['--', []],
  ])('splits %s', (text, words) => {
    expect(splitWords(text)).toEqual(words)
  })
  it('writes the same words in every style', () => {
    const text = 'XML-http requestID'
    expect(toCamelCase(text)).toBe('xmlHttpRequestId')
    expect(toPascalCase(text)).toBe('XmlHttpRequestId')
    expect(toSnakeCase(text)).toBe('xml_http_request_id')
    expect(toKebabCase(text)).toBe('xml-http-request-id')
    expect(toConstantCase(text)).toBe('XML_HTTP_REQUEST_ID')
  })
  it('does not change a name that already has the style', () => {
    const name = fc.array(fc.stringMatching(/^[a-z]{1,6}$/), { minLength: 1, maxLength: 5 })
    fc.assert(
      fc.property(name, (words) => {
        const kebab = words.join('-')
        expect(toKebabCase(kebab)).toBe(kebab)
        expect(toKebabCase(toSnakeCase(kebab))).toBe(kebab)
      }),
    )
  })
  it('makes slugs', () => {
    expect(slugify("  ¿Qué pasó en Baní? It's 100%  ")).toBe('que-paso-en-bani-its-100')
    expect(slugify('---')).toBe('')
  })
  it('changes first letters', () => {
    expect(toTitleCase('the old MAN is ñato')).toBe('The Old Man Is Ñato')
    expect(capitalize('hELLO World')).toBe('Hello world')
    expect(toUpperCaseFirst('éste Es')).toBe('Éste Es')
    expect(toLowerCaseFirst('Éste Es')).toBe('éste Es')
    expect([toUpperCaseFirst(''), toLowerCaseFirst('')]).toEqual(['', ''])
  })
})
