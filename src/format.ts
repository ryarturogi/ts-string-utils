type Names<T extends string> = T extends `${string}{${infer Name}}${infer Rest}`
  ? Name | Names<Rest>
  : never

/** The values a template needs: one for each `{name}` in it. */
export type FormatValues<T extends string> = string extends T
  ? Readonly<Record<string, unknown>> | readonly unknown[]
  : Names<T> extends `${number}`
    ? Readonly<Record<Names<T>, unknown>> | readonly unknown[]
    : Readonly<Record<Names<T>, unknown>>

/**
 * Fills in a template: `format('Hi, {name}', { name: 'Ana' })`. With numbers it
 * takes a list: `format('{0} of {1}', [2, 5])`. A `{name}` without a value stays
 * as it is.
 *
 * @throws {TypeError} if the values are not in an object or a list.
 */
export function format<const T extends string>(template: T, values: FormatValues<T>): string {
  if (typeof values !== 'object') throw new TypeError('Pass the values in an object or a list')
  return template.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
    Object.hasOwn(values, name)
      ? String((values as Readonly<Record<string, unknown>>)[name])
      : placeholder,
  )
}
