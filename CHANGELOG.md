# Changelog

This project follows [Semantic Versioning](https://semver.org).

## [2.0.0] - Unreleased

[MIGRATION.md](MIGRATION.md) explains each change with its replacement.

### Security

- `format` with a brace that is never closed, and `findAllIndexes` with an empty search, no longer run until the program is out of memory.
- `replaceWords` and `removeWords` no longer read their words as regular expressions.

### Added

- `slugify`, `splitWords`, `toConstantCase`, `removeAccents`, `chars`, `getWords`, `isAnagram` and `isSubsequence`.
- `format` takes names, and TypeScript checks them against the template.

### Changed

- Every function works with accents, emoji and any alphabet.
- `format` takes its values in an object or a list.
- `capitalize` keeps the spaces and changes only the first word.
- The package is an ES module and needs Node 22.12 or later.

### Removed

- 39 functions that JavaScript already has or that were repeated.

### Fixed

- Acronyms in case conversion, overlapping matches in `countOccurrences`, repeated replacements in `replaceMultiple`, and spaces at the end of lines in `wrapString`.

## [1.4.0] - 2023-01-31

- Last release of the first version.
