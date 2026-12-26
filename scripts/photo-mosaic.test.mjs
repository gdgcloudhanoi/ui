import assert from "node:assert/strict"
import { test } from "node:test"

import { photoMosaicLayout } from "../components/ui/photo-mosaic-layout.ts"

const counts = Array.from({ length: 199 }, (_, i) => i + 2)

/** Rows of photo numbers. Fails on an overlap or on a tile outside the grid. */
function draw({ columns, rows, tiles }) {
  const cells = Array.from({ length: rows }, () => Array(columns).fill(null))
  tiles.forEach(({ x, y, w, h }, index) => {
    for (let row = y; row < y + h; row++) {
      for (let column = x; column < x + w; column++) {
        assert.equal(cells[row]?.[column], null, `photo ${index + 1} overlaps or leaves the grid`)
        cells[row][column] = index + 1
      }
    }
  })
  return cells
}

for (const density of ["compact", "regular"]) {
  test(`${density}: 2 to 200 photos fill a rectangle without holes`, () => {
    for (const count of counts) {
      const grid = photoMosaicLayout(count)[density]
      assert.equal(grid.tiles.length, count)
      assert.ok(!draw(grid).flat().includes(null), `${count} photos leave a hole`)
    }
  })

  test(`${density}: photo 1 is 3x2, photo 2 is 2x2, the rest are 1x1 or 2x2`, () => {
    for (const count of counts) {
      const [first, second, ...rest] = photoMosaicLayout(count)[density].tiles
      assert.deepEqual(first, { x: 0, y: 0, w: 3, h: 2 })
      assert.deepEqual([second.w, second.h], [2, 2])
      for (const { w, h } of rest) assert.ok(w === h && (w === 1 || w === 2))
    }
  })

  test(`${density}: photos after the second follow the reading order`, () => {
    for (const count of counts) {
      const [, , ...rest] = photoMosaicLayout(count)[density].tiles
      const sorted = rest.toSorted((a, b) => a.y - b.y || a.x - b.x)
      assert.deepEqual(rest, sorted)
    }
  })
}

test("20 photos mix both sizes on 4 and 8 columns", () => {
  const { compact, regular } = photoMosaicLayout(20)
  assert.equal(compact.columns, 4)
  assert.equal(regular.columns, 8)
  for (const { tiles } of [compact, regular]) {
    const large = tiles.slice(2).filter(({ w }) => w === 2).length
    assert.ok(large >= 2 && large <= 6, `${large} large tiles`)
  }
})

test("phones keep 4 columns from 7 photos up", () => {
  for (const count of counts.slice(5)) {
    assert.equal(photoMosaicLayout(count).compact.columns, 4, `${count} photos`)
  }
})

test("a single photo fills a phone, and stays as big as among others from tablets up", () => {
  const { compact, regular } = photoMosaicLayout(1)
  const tiles = [{ x: 0, y: 0, w: 3, h: 2 }]
  assert.deepEqual(compact, { columns: 3, rows: 2, tiles })
  assert.deepEqual(regular, { columns: photoMosaicLayout(20).regular.columns, rows: 2, tiles })
})

test("no photos give an empty grid", () => {
  const { compact, regular } = photoMosaicLayout(0)
  assert.deepEqual([compact.tiles, compact.rows, regular.tiles, regular.rows], [[], 0, [], 0])
})
