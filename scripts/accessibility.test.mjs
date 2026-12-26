import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import path from "node:path"
import { test } from "node:test"

const folder = path.join(import.meta.dirname, "../components/ui")

/** The class lists of a source file: every quoted string, split into classes. */
const classLists = (source) =>
  [...source.matchAll(/"([^"\n]*)"/g)].map(([, text]) => text.split(/\s+/))

const files = readdirSync(folder)
  .filter((name) => name.endsWith(".tsx"))
  .map((name) => ({ name, lists: classLists(readFileSync(path.join(folder, name), "utf8")) }))

// Without its variants, "focus-visible:outline-2" is "outline-2".
const utility = (name) => name.slice(name.lastIndexOf(":") + 1)
const isFocus = (name) => /(^|:)(has-|not-)?(focus|focus-visible|data-highlighted):/.test(name)

for (const { name, lists } of files) {
  test(`${name}: focus shows in forced colours`, () => {
    for (const classes of lists) {
      // On its own it draws an outline there around every control, focused or not.
      assert.ok(!classes.includes("outline-hidden"), `use outline-none: ${classes.join(" ")}`)

      const hidesOutline = classes.includes("outline-none")
      const focus = classes.filter(isFocus).map(utility)
      if (!hidesOutline || focus.length === 0) continue
      assert.ok(
        // `outline-none` also switches off a later `outline-2`, unless its style is set again.
        focus.includes("outline-hidden") ||
          focus.includes("outline-solid") ||
          classes.includes("forced-colors:outline-solid") ||
          // Drawn over a photo, as a border.
          classes.includes("focus-visible:after:border-2"),
        `no outline on focus: ${classes.join(" ")}`
      )
    }
  })

  test(`${name}: animations stop with reduced motion`, () => {
    for (const classes of lists) {
      if (!classes.some((c) => /^animate-(?!none)/.test(utility(c)))) continue
      assert.ok(
        classes.some((c) => /^motion-reduce:animate-none!?$/.test(c)),
        `add motion-reduce:animate-none: ${classes.join(" ")}`
      )
    }
  })
}
