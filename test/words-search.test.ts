import * as fc from 'fast-check'
import { describe, expect, it } from 'vitest'
import {
  countOccurrences,
  countWords,
  findAllIndexes,
  format,
  getCommonPrefix,
  getCommonSuffix,
  getLongestCommonSubstring,
  getLongestWord,
  getNthIndex,
  getShortestWord,
  getStringDistance,
  getWords,
  isSubsequence,
  isValidNumber,
  removeWords,
  replaceMultiple,
  replaceWords,
  substringAfter,
  substringBefore,
  substringBetween,
  wrapString,
} from '../src/index.ts'

describe('words', () => {
  it('finds them in any language', () => {
    expect(getWords('¡Hola, señor Núñez!')).toEqual(['Hola', 'señor', 'Núñez'])
    expect(countWords('東京に行く', 'ja')).toBeGreaterThan(1)
    expect(countWords(' ... ')).toBe(0)
  })
  it('finds the longest and the shortest', () => {
    expect(getLongestWord('one three seven')).toBe('three')
    expect(getShortestWord('three one two')).toBe('one')
    expect([getLongestWord(''), getShortestWord('')]).toEqual(['', ''])
  })
  it('replaces whole words only', () => {
    expect(replaceWords('Cat category cat', { cat: 'dog' })).toBe('dog category dog')
    expect(replaceWords('años año', { año: 'mes' })).toBe('años mes')
    expect(replaceWords('a a+b', { 'a+b': 'c' })).toBe('a c')
    expect(replaceWords('same', {})).toBe('same')
  })
  it('leaves a letter that only looks equal to the pattern', () => {
    // Without case, a pattern takes the old long s for an s. They are not the same word.
    expect(replaceWords('\u017F s', { s: 'x' })).toBe('\u017F x')
  })
  it('removes whole words and their space', () => {
    expect(removeWords('the cat and the category', ['the', 'cat'])).toBe('and category')
    expect(removeWords('x a b y', ['a', 'b'])).toBe('x y')
    expect(removeWords('same text', [])).toBe('same text')
  })
  it('replaces several texts in one pass', () => {
    expect(replaceMultiple('a b', { a: 'b', b: 'a' })).toBe('b a')
    expect(replaceMultiple('aab', { a: '1', aa: '2' })).toBe('2b')
    expect(replaceMultiple('1.5', { '.': ',' })).toBe('1,5')
  })
  it('wraps between words', () => {
    expect(wrapString('Hello big world', 9)).toBe('Hello big\nworld')
    expect(wrapString('a extraordinary b', 5, '|')).toBe('a|extraordinary|b')
  })
  it('never makes a line longer than asked, unless one word is', () => {
    fc.assert(
      fc.property(fc.lorem(), fc.integer({ min: 1, max: 40 }), (text, length) => {
        const lines = wrapString(text, length).split('\n')
        expect(lines.every((line) => line.length <= length || !line.includes(' '))).toBe(true)
        expect(lines.join(' ')).toBe(text)
      }),
    )
  })
})

describe('search', () => {
  it('counts and finds', () => {
    expect(countOccurrences('aaab', 'aab')).toBe(1)
    expect(countOccurrences('a.b', '.')).toBe(1)
    expect(findAllIndexes('aaa', 'aa')).toEqual([0, 1])
    expect(getNthIndex('a-b-c', '-', 2)).toBe(3)
    expect(getNthIndex('a-b', '-', 2)).toBe(-1)
  })
  it('has an answer for an empty search', () => {
    expect(countOccurrences('abc', '')).toBe(0)
    expect(findAllIndexes('abc', '')).toEqual([])
    expect(getNthIndex('abc', '', 1)).toBe(-1)
    expect(getNthIndex('abc', 'a', 0)).toBe(-1)
  })
  it('takes the text around a mark', () => {
    expect(substringBefore('key=a=b', '=')).toBe('key')
    expect(substringAfter('key=a=b', '=')).toBe('a=b')
    expect([substringBefore('key', '='), substringAfter('key', '=')]).toEqual(['key', 'key'])
    expect([substringBefore('key', ''), substringAfter('key', '')]).toEqual(['key', 'key'])
    expect(substringBetween('a [b] c', '[', ']')).toBe('b')
    expect(substringBetween('a ]b[ c', '[', ']')).toBe('')
    expect(substringBetween('a', '[', ']')).toBe('')
  })
  it('finds what texts share', () => {
    expect(getCommonPrefix(['interview', 'internet', 'interval'])).toBe('inter')
    expect(getCommonPrefix(['ab', 'abc'])).toBe('ab')
    expect(getCommonSuffix(['nation', 'station'])).toBe('ation')
    expect(getCommonSuffix(['on', 'station'])).toBe('on')
    expect([getCommonPrefix([]), getCommonSuffix([])]).toEqual(['', ''])
    expect(getLongestCommonSubstring('el camino largo', 'un camino corto')).toBe(' camino ')
    expect(getLongestCommonSubstring('abc', 'abd')).toBe('ab')
    expect(getLongestCommonSubstring('abc', 'xyz')).toBe('')
  })
  it('measures distance', () => {
    expect(getStringDistance('kitten', 'sitting')).toBe(3)
    expect(getStringDistance('', 'abc')).toBe(3)
    expect(getStringDistance('🇩🇴', '🇪🇸')).toBe(1)
    fc.assert(
      fc.property(fc.string(), fc.string(), (a, b) => {
        expect(getStringDistance(a, b)).toBe(getStringDistance(b, a))
        expect(getStringDistance(a, a)).toBe(0)
      }),
    )
  })
  it('finds characters in order', () => {
    expect(isSubsequence('search box', 'sbx')).toBe(true)
    expect(isSubsequence('search box', 'xb')).toBe(false)
  })
  it.each(['1', ' -1.5 ', '+.5', '2.', '1e-3'])('accepts the number %s', (text) => {
    expect(isValidNumber(text)).toBe(true)
  })
  it.each(['', ' ', '1e', '.', '1,5', '0x1F', '1 2', 'NaN'])('rejects %j', (text) => {
    expect(isValidNumber(text)).toBe(false)
  })
})

describe('format', () => {
  it('fills in names and numbers', () => {
    expect(format('Hi, {name}', { name: 'Ana' })).toBe('Hi, Ana')
    expect(format('{0} of {1}, {0}', [2, 5])).toBe('2 of 5, 2')
  })
  it('leaves what it does not know', () => {
    const template: string = '{ {} {toString} {missing} {ok}'
    expect(format(template, { ok: null })).toBe('{ {} {toString} {missing} null')
  })
  it('explains the mistake when the values are not together', () => {
    // @ts-expect-error: version 1 took the values one by one
    expect(() => format('{0}', 'Ana')).toThrow('Pass the values in an object or a list')
  })
})
