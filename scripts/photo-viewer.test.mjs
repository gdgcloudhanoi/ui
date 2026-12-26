import assert from "node:assert/strict"
import { test } from "node:test"

import {
  fitView,
  groupOf,
  isDoubleTap,
  MAX_ZOOM,
  placeOf,
  REST,
  swipeDirection,
  swipeOffset,
  toStage,
  wheelFactor,
  zoomAt,
} from "../components/ui/photo-viewer-logic.ts"

const stage = { width: 400, height: 800 }
const landscape = { width: 3000, height: 2000 }
const portrait = { width: 2000, height: 3000 }

/** The spot of the photo drawn at a stage point, in px of the unzoomed photo. */
const spot = (view, at) => ({ x: (at.x - view.x) / view.scale, y: (at.y - view.y) / view.scale })

const near = (a, b) => assert.ok(Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6)

test("an unzoomed photo can't be moved", () => {
  for (const photo of [landscape, portrait]) {
    assert.deepEqual(fitView(photo, stage, { scale: 1, x: 90, y: -90 }), REST)
  }
})

test("the zoom stays between 1 and the maximum", () => {
  assert.equal(fitView(landscape, stage, { scale: 0.2, x: 0, y: 0 }).scale, 1)
  assert.equal(fitView(landscape, stage, { scale: 99, x: 0, y: 0 }).scale, MAX_ZOOM)
})

test("panning stops at the edges of the photo", () => {
  // Contained at 400x267, so 2x is 800x533: it covers the width but not the height.
  assert.deepEqual(fitView(landscape, stage, { scale: 2, x: 999, y: 999 }), { scale: 2, x: 200, y: 0 })
  assert.deepEqual(fitView(landscape, stage, { scale: 2, x: -999, y: 0 }), { scale: 2, x: -200, y: 0 })
  // Contained at 400x600, so 2x is 800x1200.
  assert.deepEqual(fitView(portrait, stage, { scale: 2, x: 999, y: -999 }), { scale: 2, x: 200, y: -200 })
})

test("zooming keeps the spot under the pointer", () => {
  const at = { x: 60, y: 20 }
  const first = zoomAt(portrait, stage, REST, 3, at)
  near(spot(first, at), spot(REST, at))
  near(spot(zoomAt(portrait, stage, first, 4, at), at), spot(REST, at))
})

test("a pinch that travels takes the photo along", () => {
  const from = { scale: 3, x: 0, y: 0 }
  const view = zoomAt(portrait, stage, from, 3, { x: 0, y: 0 }, { x: 30, y: -40 })
  assert.deepEqual(view, { scale: 3, x: 30, y: -40 })
})

test("zooming back out centres the photo", () => {
  const view = zoomAt(portrait, stage, { scale: 4, x: 500, y: 300 }, 0.5, { x: 100, y: 100 })
  assert.deepEqual(view, REST)
})

test("toStage measures from the centre", () => {
  const box = { left: 10, top: 50, width: 400, height: 800 }
  assert.deepEqual(toStage({ x: 210, y: 450 }, box), { x: 0, y: 0 })
  assert.deepEqual(toStage({ x: 10, y: 50 }, box), { x: -200, y: -400 })
})

test("scrolling up zooms in, and a line counts as 16px", () => {
  assert.ok(wheelFactor({ deltaY: -100, deltaMode: 0, ctrlKey: false }) > 1)
  assert.ok(wheelFactor({ deltaY: 100, deltaMode: 0, ctrlKey: false }) < 1)
  assert.equal(
    wheelFactor({ deltaY: 3, deltaMode: 1, ctrlKey: false }),
    wheelFactor({ deltaY: 48, deltaMode: 0, ctrlKey: false })
  )
})

test("a swipe follows the finger, resists at an end and ignores vertical drags", () => {
  const start = { x: 200, y: 400 }
  const both = { previous: true, next: true }
  assert.equal(swipeOffset(start, { x: 110, y: 420 }, both), -90)
  assert.equal(swipeOffset(start, { x: 110, y: 420 }, { previous: true, next: false }), -30)
  assert.equal(swipeOffset(start, { x: 290, y: 420 }, { previous: false, next: true }), 30)
  assert.equal(swipeOffset(start, { x: 180, y: 500 }, both), null)
})

test("a released swipe needs 60px and a neighbour", () => {
  const both = { previous: true, next: true }
  assert.equal(swipeDirection(-60, both), 1)
  assert.equal(swipeDirection(60, both), -1)
  assert.equal(swipeDirection(-59, both), 0)
  assert.equal(swipeDirection(-200, { previous: true, next: false }), 0)
  assert.equal(swipeDirection(200, { previous: false, next: true }), 0)
})

test("two quick taps in one place are a double tap", () => {
  const tap = { x: 100, y: 100, time: 1000 }
  assert.equal(isDoubleTap(null, tap), false)
  assert.equal(isDoubleTap(tap, { x: 110, y: 105, time: 1200 }), true)
  assert.equal(isDoubleTap(tap, { x: 110, y: 105, time: 1400 }), false)
  assert.equal(isDoubleTap(tap, { x: 200, y: 100, time: 1200 }), false)
})

const photo = (id, group) => ({ id, src: `/${id}.webp`, group })
const photos = [photo("a"), photo("b", [photo("b2"), photo("b3")]), photo("c")]
const ids = (place) => [place.previous?.id, place.photo.id, place.next?.id]

test("paging goes through a group and on to the next tile, both ways", () => {
  assert.deepEqual(ids(placeOf(photos, "a")), [undefined, "a", "b"])
  assert.deepEqual(ids(placeOf(photos, "b")), ["a", "b", "b2"])
  assert.deepEqual(ids(placeOf(photos, "b3")), ["b2", "b3", "c"])
  assert.deepEqual(ids(placeOf(photos, "c")), ["b3", "c", undefined])
  assert.equal(placeOf(photos, "b2").index, 1)
})

test("a photo without an id is found by its address, and an unknown one is not", () => {
  assert.equal(placeOf([{ src: "/x.webp" }], "/x.webp").index, 0)
  assert.equal(placeOf(photos, "nope"), null)
  assert.equal(placeOf([], "a"), null)
})

test("a group may list its own tile", () => {
  assert.deepEqual(groupOf(photo("a", [photo("a"), photo("b")])).map(({ id }) => id), ["a", "b"])
  assert.equal(groupOf(photo("a", [photo("a")])), null)
  assert.equal(groupOf(photo("a", [])), null)
})
