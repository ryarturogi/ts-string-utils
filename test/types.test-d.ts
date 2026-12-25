import { expectTypeOf, it } from 'vitest'
import { type FormatValues, format } from '../src/index.ts'

it('asks for the values in the template', () => {
  expectTypeOf<FormatValues<'{name} has {count}'>>().toEqualTypeOf<
    Readonly<Record<'name' | 'count', unknown>>
  >()
  format('{0} of {1}', [2, 5])
  // @ts-expect-error: `count` is missing
  format('{name} has {count}', { name: 'Ana' })
  // @ts-expect-error: the name has a typo
  format('{name}', { nmae: 'Ana' })
})
