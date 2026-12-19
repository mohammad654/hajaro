/**
 * Values for `date` and `datetime-local` inputs, in the visitor's own time zone. `toISOString()`
 * alone gives UTC: yesterday's date just after midnight, and times one or two hours off.
 */

/** '2026-12-19T18:30' */
export function localDateTime(value: Date | string = new Date()): string {
  const date = new Date(value);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

/** '2026-12-19' */
export function localDate(): string {
  return localDateTime().slice(0, 10);
}
