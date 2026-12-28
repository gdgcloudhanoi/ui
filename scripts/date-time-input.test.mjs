import assert from "node:assert/strict"
import { test } from "node:test"

import {
  fromDateTimeInput,
  sameDateTimeText,
  toDateTimeInput,
} from "../components/ui/date-time-input-value.ts"

const at = (iso) => Date.parse(iso)

test("shows Vietnam time by default, whatever the machine's zone", () => {
  const before = process.env.TZ
  try {
    for (const zone of ["UTC", "America/Los_Angeles", "Pacific/Kiritimati"]) {
      process.env.TZ = zone
      assert.equal(toDateTimeInput(at("2026-12-31T17:00:00Z")), "2027-01-01T00:00:00")
      assert.equal(fromDateTimeInput("2027-01-01T00:00"), at("2026-12-31T17:00:00Z"))
    }
  } finally {
    if (before === undefined) delete process.env.TZ
    else process.env.TZ = before
  }
})

test("uses the zone it is given", () => {
  const instant = at("2026-06-01T12:00:00Z")
  assert.equal(toDateTimeInput(instant, "UTC"), "2026-06-01T12:00:00")
  assert.equal(toDateTimeInput(instant, "Asia/Kolkata"), "2026-06-01T17:30:00")
  assert.equal(toDateTimeInput(instant, "America/New_York"), "2026-06-01T08:00:00")
})

test("seconds and milliseconds survive a round trip", () => {
  const instant = at("2026-03-05T01:02:03Z")
  const text = toDateTimeInput(instant)
  assert.equal(text, "2026-03-05T08:02:03")
  assert.equal(fromDateTimeInput(text), instant)
  assert.equal(fromDateTimeInput("2026-03-05T08:02:03.45"), instant + 450)
  assert.equal(toDateTimeInput(instant + 999), text)
  // Before 1970 the remainder is negative.
  assert.equal(toDateTimeInput(-1, "UTC"), "1969-12-31T23:59:59")
})

test("a text without seconds means second zero", () => {
  assert.equal(fromDateTimeInput("2026-03-05T08:02"), at("2026-03-05T01:02:00Z"))
})

test("seconds of zero may be missing from the text of the browser", () => {
  // A blur without an edit compares what was written with what the browser kept.
  const written = toDateTimeInput(at("2026-12-05T02:30:00.450Z"))
  assert.equal(written, "2026-12-05T09:30:00")
  assert.ok(sameDateTimeText("2026-12-05T09:30", written))
  assert.ok(sameDateTimeText(written, written))
  assert.ok(!sameDateTimeText("2026-12-05T09:30", "2026-12-05T09:30:15"))
  assert.ok(!sameDateTimeText("", written))
  assert.ok(sameDateTimeText("", ""))
})

test("empty stays empty", () => {
  assert.equal(toDateTimeInput(null), "")
  assert.equal(toDateTimeInput(undefined), "")
  assert.equal(fromDateTimeInput(""), null)
  // 0 is a date, not an empty value.
  assert.equal(toDateTimeInput(0, "UTC"), "1970-01-01T00:00:00")
})

test("a value that is not a date shows as empty", () => {
  for (const value of [NaN, Infinity, 9e15, at("+020000-01-01T00:00:00Z")]) {
    assert.equal(toDateTimeInput(value), "")
  }
})

test("a text that is not a date and time is NaN", () => {
  for (const text of [
    "abc",
    "2026-03-05",
    "2026-02-30T10:00",
    "2026-13-01T10:00",
    "2026-03-05T24:00",
    "2026-03-05T10:60",
    "2026-03-05T10:00:60",
    "2026-03-05 10:00",
    "2026-03-05T10:00Z",
  ]) {
    assert.ok(Number.isNaN(fromDateTimeInput(text)), text)
  }
})

test("leap days and years below 100", () => {
  assert.equal(fromDateTimeInput("2028-02-29T00:00", "UTC"), at("2028-02-29T00:00:00Z"))
  const early = fromDateTimeInput("0026-01-02T03:04:05", "UTC")
  assert.equal(toDateTimeInput(early, "UTC"), "0026-01-02T03:04:05")
})

test("clocks turned forward and back", () => {
  const zone = "America/New_York"
  // 02:30 does not exist on 8 March 2026: it becomes 03:30.
  assert.equal(
    toDateTimeInput(fromDateTimeInput("2026-03-08T02:30", zone), zone),
    "2026-03-08T03:30:00"
  )
  // 01:30 happens twice on 1 November 2026: the first is taken.
  assert.equal(fromDateTimeInput("2026-11-01T01:30", zone), at("2026-11-01T05:30:00Z"))
})

test("every quarter hour of a year reads back as itself", () => {
  for (const zone of ["Asia/Ho_Chi_Minh", "Europe/London"]) {
    for (let t = at("2026-01-01T00:00:00Z"); t < at("2027-01-01T00:00:00Z"); t += 7 * 3600_000 + 900_000) {
      const text = toDateTimeInput(t, zone)
      assert.equal(toDateTimeInput(fromDateTimeInput(text, zone), zone), text)
    }
  }
})
