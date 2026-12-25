# From version 1 to version 2

## Two calls that never ended

In version 1, `format` with an opening brace that is never closed and `findAllIndexes` or `getAllPosition` with an empty search ran until the program was out of memory. If any of those texts come from a user, update soon.

## What works differently

| In version 1                                            | In version 2                                                  |
| ------------------------------------------------------- | ------------------------------------------------------------- |
| `format('{0} {1}', a, b)`                               | `format('{0} {1}', [a, b])`, or names: `format('{x}', { x })` |
| `capitalize('hello world')` gave `HelloWorld`           | It gives `Hello world`. For every word, use `toTitleCase`     |
| `toSnakeCase('XMLHttp')` gave `x_m_l_http`              | It gives `xml_http`                                           |
| `toKebabCase` and `toSnakeCase` kept dots and symbols   | Every symbol separates words                                  |
| `reverse`, `truncate` and others broke emoji            | They work with whole characters                               |
| `isPalindrome` skipped letters with accents             | It compares them without the accent                           |
| `removeSpecialCharacters` removed `ñ` and `é`           | It keeps the letters of every alphabet                        |
| `countWords` split `señor` in two                       | It counts one word                                            |
| `replaceWords` and `removeWords` read words as patterns | They read them as plain text                                  |
| `replaceMultiple` could replace a replacement           | It makes one pass                                             |
| `countOccurrences('aaab', 'aab')` gave `0`              | It gives `1`                                                  |
| `isValidNumber('1e')` was `true`                        | It is `false`                                                 |
| `wrapString` left a space at the end of each line       | It does not, and lines use the whole length                   |
| `removeWords` could leave two spaces                    | It leaves one                                                 |
| Some functions accepted `null`                          | They need a string                                            |
| `require('ts-string-utilities')` on any Node            | Needs Node 22.12 or later                                     |

## What to use instead

Version 2 drops the functions that JavaScript already has and the ones that were repeated.

| Removed                                                      | Use                                                                |
| ------------------------------------------------------------ | ------------------------------------------------------------------ |
| `replaceAll`, `startsWith`, `endsWith`                       | The string methods with the same names                             |
| `pad`, `leftPad` / `rightPad`                                | `text.padStart(n, char)` / `text.padEnd(n, char)`                  |
| `trimLeft`, `trimRight`, `trimBoth`                          | `trimStart()`, `trimEnd()`, `trim()`                               |
| `repeatString`, `findIndex`                                  | `text.repeat(n)`, `text.indexOf(search)`                           |
| `sliceString`, `removeFirst(text, n)`, `removeLast(text, n)` | `text.slice(a, b)`, `text.slice(n)`, `text.slice(0, -n)`           |
| `splitString`, `splitByWords`, `splitByLines`                | `text.split(separator)`                                            |
| `splitAt(text, i)`                                           | `[text.slice(0, i), text.slice(i)]`                                |
| `insertString(text, added, i)`                               | `text.slice(0, i) + added + text.slice(i)`                         |
| `joinArray(list, separator)`                                 | `list.join(separator)`                                             |
| `filterString(text, pattern, next)`                          | `text.replace(new RegExp(pattern, 'g'), next)`                     |
| `removeSpaces(text)`                                         | `text.replaceAll(' ', '')`                                         |
| `removeCharacters(text, list)`                               | `chars(text).filter((c) => !list.includes(c)).join('')`            |
| `removeDuplicates(text)`                                     | `[...new Set(chars(text))].join('')`                               |
| `getFirstChar`, `getLastChar`                                | `chars(text)[0]`, `chars(text).at(-1)`                             |
| `getWordCount`, `countWordsInString`                         | `countWords`                                                       |
| `getAllPosition`                                             | `findAllIndexes`                                                   |
| `getLetterCount(text)`                                       | `text.match(/\p{L}/gu)?.length ?? 0`                               |
| `getDigitCount(text)`                                        | `text.match(/\d/g)?.length ?? 0`                                   |
| `getSpecialCharCount(text)`                                  | `text.match(/[^\p{L}\p{N} ]/gu)?.length ?? 0`                      |
| `contains(text, search)`, which allowed gaps                 | `isSubsequence`, or `text.includes(search)` without gaps           |
| `getAnagrams`, which ran out of memory with 12 letters       | `isAnagram(a, b)` to compare two texts                             |
| `getMatchingWords(text, list)`                               | `list.filter((word) => word.toLowerCase() === text.toLowerCase())` |
| `longestContaining`, `shortestContaining`                    | `getWords(text).filter((word) => …)`                               |
| `commonSubstring`, `getRandomSubstring`                      | No replacement                                                     |
