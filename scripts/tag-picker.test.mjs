import assert from "node:assert/strict"
import { test } from "node:test"

import { foldText, sameTitle } from "../components/ui/tag-picker-search.ts"

test("search ignores Vietnamese marks, case and extra spaces", () => {
  assert.equal(foldText("  Đà   Nẵng "), "da nang")
  assert.equal(foldText("Hội thảo ĐIỆN TOÁN đám mây"), "hoi thao dien toan dam may")
  assert.equal(foldText("Hà Nội".normalize("NFD")), foldText("Hà Nội"))
})

test("titles that differ in marks are different tags", () => {
  assert.ok(sameTitle("Hà Nội", "hà  nội ".normalize("NFD")))
  assert.ok(!sameTitle("Ha", "Hà"))
})
