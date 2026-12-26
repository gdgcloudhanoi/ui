// Conversion between an instant (milliseconds since 1970) and the value of an
// <input type="datetime-local">, in a named time zone, never the browser's.

const DEFAULT_TIME_ZONE = "Asia/Ho_Chi_Minh"
const DAY = 24 * 60 * 60 * 1000
const PATTERN = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?$/

const formats = new Map<string, Intl.DateTimeFormat>()

/** The wall clock of the zone at an instant, written as if it were UTC. */
function wallTime(instant: number, timeZone: string) {
  let format = formats.get(timeZone)
  if (!format) {
    format = new Intl.DateTimeFormat("en-US", {
      timeZone,
      hourCycle: "h23",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    formats.set(timeZone, format)
  }
  const parts: Record<string, number> = {}
  for (const { type, value } of format.formatToParts(instant)) {
    parts[type] = Number(value)
  }
  const date = new Date(0)
  // setUTCFullYear, because Date.UTC reads the years 0 to 99 as 1900 to 1999.
  date.setUTCFullYear(parts.year, parts.month - 1, parts.day)
  // The formatter drops milliseconds.
  date.setUTCHours(parts.hour, parts.minute, parts.second, ((instant % 1000) + 1000) % 1000)
  return date.getTime()
}

/** "" for no value and for one that is not a date of a four digit year. */
function toDateTimeInput(
  value: number | null | undefined,
  timeZone: string = DEFAULT_TIME_ZONE
) {
  if (value === null || value === undefined) return ""
  if (!Number.isFinite(value) || Math.abs(value) > 8.6e15) return ""
  const date = new Date(wallTime(value, timeZone))
  const year = date.getUTCFullYear()
  if (year < 1 || year > 9999) return ""
  return date.toISOString().slice(0, 19)
}

/**
 * `null` for an empty text, `NaN` for one that is not a date and time. A time
 * that happens twice (clocks turned back) is the first of the two; one that is
 * skipped (clocks turned forward) moves forward by the gap.
 */
function fromDateTimeInput(
  text: string,
  timeZone: string = DEFAULT_TIME_ZONE
): number | null {
  if (text === "") return null
  const match = PATTERN.exec(text)
  if (!match) return NaN
  const [year, month, day, hour, minute, second] = match
    .slice(1, 7)
    .map((part) => Number(part ?? 0))
  const date = new Date(0)
  date.setUTCFullYear(year, month - 1, day)
  date.setUTCHours(hour, minute, second, Number((match[7] ?? "").padEnd(3, "0")))
  // Out of range parts would roll over into another date.
  if (date.toISOString().slice(0, 16) !== text.slice(0, 16) || second > 59) {
    return NaN
  }
  const wall = date.getTime()
  const offsets = [wall - DAY, wall + DAY].map(
    (instant) => wallTime(instant, timeZone) - instant
  )
  const matches = offsets
    .map((offset) => wall - offset)
    .filter((instant) => wallTime(instant, timeZone) === wall)
  return matches.length > 0 ? Math.min(...matches) : wall - offsets[0]
}

/** Browsers drop seconds that are zero: "...T09:30" is "...T09:30:00". */
function sameDateTimeText(a: string, b: string) {
  const full = (text: string) => (text.length === 16 ? `${text}:00` : text)
  return full(a) === full(b)
}

export {
  DEFAULT_TIME_ZONE,
  fromDateTimeInput,
  sameDateTimeText,
  toDateTimeInput,
}
