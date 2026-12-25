# ts-string-utilities

String utilities for TypeScript that understand accents, emoji and every alphabet.

[![npm](https://img.shields.io/npm/v/ts-string-utilities)](https://www.npmjs.com/package/ts-string-utilities) [![CI](https://github.com/ryarturogi/ts-string-utils/actions/workflows/ci.yml/badge.svg)](https://github.com/ryarturogi/ts-string-utils/actions/workflows/ci.yml)

```sh
npm install ts-string-utilities
```

```ts
import { format, reverse, slugify, toKebabCase } from 'ts-string-utilities'

slugify('¿Qué pasó en Baní?') // => 'que-paso-en-bani'

toKebabCase('XMLHttpRequest') // => 'xml-http-request'

reverse('hola 🇩🇴') // => '🇩🇴 aloh'

format('{name} has {count} orders', { name: 'Ana', count: 3 }) // => 'Ana has 3 orders'
```

- **Correct with real text.** `ñ` is a letter and a family emoji is one character, in every function that counts, cuts or compares characters.
- **Typed templates.** `format('Hi, {name}', { nmae: 'Ana' })` does not compile.
- **Nothing that JavaScript already does.** For `padStart` or `replaceAll`, use the language.
- **No dependencies.** Import one function and your bundler drops the rest.

It needs Node 22.12 or later, or any current browser. It is an ES module, and `require()` works too on those versions of Node.

## Functions

### Case and slugs

| Function         | Result for `XMLHttp request` |
| ---------------- | ---------------------------- |
| `toCamelCase`    | `xmlHttpRequest`             |
| `toPascalCase`   | `XmlHttpRequest`             |
| `toSnakeCase`    | `xml_http_request`           |
| `toKebabCase`    | `xml-http-request`           |
| `toConstantCase` | `XML_HTTP_REQUEST`           |
| `toTitleCase`    | `Xmlhttp Request`            |
| `capitalize`     | `Xmlhttp request`            |
| `splitWords`     | `['XML', 'Http', 'request']` |

`toUpperCaseFirst` and `toLowerCaseFirst` change the first letter only. `slugify` removes accents and keeps letters and numbers of any alphabet.

### Characters

| Function                                          | What it does                                                  |
| ------------------------------------------------- | ------------------------------------------------------------- |
| `chars(text)`                                     | Splits text into the characters a person sees.                |
| `reverse(text)`                                   | Reverses text.                                                |
| `truncate(text, length, ending?)`                 | Keeps the first characters and adds `...` when some were cut. |
| `removeAccents(text)`                             | `Baní` becomes `Bani`.                                        |
| `removeSpecialCharacters(text)`                   | Keeps letters, numbers and white space.                       |
| `getCharFrequency(text)` / `getUniqueChars(text)` | Counts or lists the characters.                               |
| `isPalindrome(text)` / `isAnagram(a, b)`          | Ignores case, accents and punctuation.                        |
| `randomize(text, random?)`                        | Puts the characters in random order.                          |

### Words

| Function                                                 | What it does                                             |
| -------------------------------------------------------- | -------------------------------------------------------- |
| `getWords(text, locale?)` / `countWords(text, locale?)`  | Lists or counts words, also in languages without spaces. |
| `getLongestWord` / `getShortestWord`                     | The first one wins a tie.                                |
| `replaceWords(text, words)` / `removeWords(text, words)` | Whole words only, whatever their case.                   |
| `replaceMultiple(text, replacements)`                    | Replaces several texts in one pass.                      |
| `wrapString(text, length, lineBreak?)`                   | Breaks text into lines, between words.                   |

```ts
import { replaceMultiple, replaceWords } from 'ts-string-utilities'

replaceWords('Cat, category', { cat: 'dog' }) // => 'dog, category'

replaceMultiple('a b', { a: 'b', b: 'a' }) // => 'b a'
```

### Search and compare

| Function                                                        | What it does                                                |
| --------------------------------------------------------------- | ----------------------------------------------------------- |
| `countOccurrences(text, search)`                                | Counts appearances, without overlaps.                       |
| `findAllIndexes(text, search)` / `getNthIndex(text, search, n)` | Finds where they start.                                     |
| `substringBefore` / `substringAfter` / `substringBetween`       | Takes the text around a mark.                               |
| `getCommonPrefix(texts)` / `getCommonSuffix(texts)`             | What all the texts share.                                   |
| `getLongestCommonSubstring(a, b)`                               | The longest text inside both.                               |
| `getStringDistance(a, b)`                                       | Changes needed to turn one into the other (Levenshtein).    |
| `isSubsequence(text, search)`                                   | Whether the characters appear in order, for a fuzzy search. |
| `isValidNumber(text)`                                           | Whether the text is a decimal number.                       |

```ts
import { getStringDistance, substringBetween } from 'ts-string-utilities'

getStringDistance('kitten', 'sitting') // => 3

substringBetween('Total: [42] items', '[', ']') // => '42'
```

### Templates

`format(template, values)` takes an object for names and a list for numbers:

```ts
import { format } from 'ts-string-utilities'

format('Page {0} of {1}', [2, 5]) // => 'Page 2 of 5'
```

## Coming from version 1

Version 2 fixes two calls that never ended and works with accents and emoji. [MIGRATION.md](MIGRATION.md) lists every change with its replacement.

## Contributing

`pnpm install`, then `pnpm check` runs what CI runs: lint, types, tests at 100% coverage and a check of the package. The examples on this page are tests as well.

## License

[MIT](LICENSE)
