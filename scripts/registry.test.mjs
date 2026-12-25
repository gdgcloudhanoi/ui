import assert from "node:assert/strict"
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import path from "node:path"
import { after, test } from "node:test"

import { cn } from "../lib/utils.ts"
import { checkRegistry, checkTheme, importsOf } from "./check-registry.mjs"

const root = mkdtempSync(path.join(tmpdir(), "registry-"))
after(() => rmSync(root, { recursive: true }))

function item(name, source, fields = {}) {
  const file = `components/ui/${name}.tsx`
  mkdirSync(path.join(root, "components/ui"), { recursive: true })
  writeFileSync(path.join(root, file), source)
  return { name, files: [{ path: file, type: "registry:ui" }], ...fields }
}

const check = (...items) => checkRegistry({ items }, root)

for (const size of ["text-display", "text-caption", "text-code"]) {
  test(`cn keeps ${size} next to a text colour`, () => {
    assert.equal(cn(size, "text-mute"), `${size} text-mute`)
    assert.equal(cn("text-mute", size), `text-mute ${size}`)
    assert.equal(cn("text-base", size), size)
    assert.equal(cn(size, "text-sm"), "text-sm")
  })
}

test("importsOf finds every kind of import", () => {
  assert.deepEqual(
    importsOf(`"use client"
import * as React from "react"
import {
  a,
  type B,
} from '@/lib/a'
import "./side-effect"
// import x from "commented"
export * from "../b"
const c = () => import("c")
`),
    ["react", "@/lib/a", "./side-effect", "../b", "c"]
  )
})

test("importsOf is not confused by comments or by several statements on one line", () => {
  assert.deepEqual(
    importsOf(`"use client"; import a from "a"; import b from "b"
import {
  c, // it's the "main" one
} from "c"
export function f() {
  return a // from "nowhere"
}
`),
    ["a", "b", "c"]
  )
})

test("accepts a declared internal import", () => {
  const button = item("button", `export const Button = null`)
  const dialog = item("dialog", `import { Button } from "@/components/ui/button"`, {
    registryDependencies: ["@gdgcloudhanoi/button"],
  })
  assert.deepEqual(check(button, dialog), [])
})

test("rejects undeclared imports, absolute or relative", () => {
  const button = item("button", `export const Button = null`)
  for (const specifier of ["@/components/ui/button", "./button"]) {
    const dialog = item("dialog", `import { Button } from "${specifier}"`)
    assert.match(check(button, dialog).join(), /add "@gdgcloudhanoi\/button" to registryDependencies/)
  }
  assert.match(check(item("x", `import y from "@/lib/y"`)).join(), /no registry item provides/)
  assert.match(check(item("x", `import y from "y/z"`)).join(), /add "y" to dependencies/)
})

test("rejects registryDependencies outside the namespace", () => {
  const button = item("button", "")
  const withDependency = (dependency) =>
    check(button, item("x", "", { registryDependencies: [dependency] })).join()

  assert.match(withDependency("button"), /stock shadcn/)
  assert.match(withDependency("https://ui.gdgcloudhanoi.dev/r/button.json"), /write registryDependency/)
  assert.match(withDependency("http://localhost:3002/r/button.json"), /write registryDependency/)
  assert.match(withDependency("@shadcn/button"), /stock shadcn/)
  assert.match(withDependency("@gdgcloudhanoi/nope"), /not in registry\.json/)
  assert.equal(withDependency("@gdgcloudhanoi/button"), "")
  assert.equal(withDependency("@magicui/marquee"), "")
})

test("reports theme tokens that differ from the docs stylesheet", () => {
  const registry = {
    items: [{ name: "theme", cssVars: { theme: {}, light: { ink: "#202124" }, dark: {} } }],
  }
  assert.deepEqual(checkTheme(registry, ":root { --ink: #202124; }"), [])
  assert.match(checkTheme(registry, ":root { --ink: #000; }").join(), /"ink"/)
  assert.match(checkTheme(registry, ":root { --ink: #202124; --new: 1px; }").join(), /"new"/)
})
