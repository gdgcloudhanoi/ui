// Checks registry.json against the source files. Run with `pnpm registry:check`.
import { existsSync, readFileSync } from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import postcss from "postcss"

const NAMESPACE = "@gdgcloudhanoi/"
const REGISTRY_HOST = "ui.gdgcloudhanoi.dev"
// Every consumer app already has these.
const PROVIDED = new Set(["react", "react-dom", "next"])
const EXTENSIONS = ["", ".ts", ".tsx", ".css", "/index.ts", "/index.tsx"]

/** Module specifiers imported by a source file, including `import()` and re-exports. */
export function importsOf(source) {
  const code = source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[\s,;{}()])\/\/.*$/gm, "$1")
  const pattern =
    /(?:^|;)\s*(?:import|export)\b[^"';]*?\bfrom\s*["']([^"']+)["']|(?:^|;)\s*import\s*["']([^"']+)["']|\bimport\(\s*["']([^"']+)["']/gm
  return [...code.matchAll(pattern)].map((m) => m[1] ?? m[2] ?? m[3])
}

const packageName = (specifier) =>
  specifier.split("/", specifier.startsWith("@") ? 2 : 1).join("/")

export function checkRegistry(registry, root) {
  const errors = []
  const names = new Set()
  const ownerOf = new Map()

  for (const item of registry.items) {
    if (names.has(item.name)) errors.push(`${item.name}: listed twice`)
    names.add(item.name)
    for (const file of item.files ?? []) {
      const owner = ownerOf.get(file.path)
      if (owner) errors.push(`${item.name}: ${file.path} already belongs to "${owner}"`)
      else ownerOf.set(file.path, item.name)
    }
  }

  for (const item of registry.items) {
    const fail = (message) => errors.push(`${item.name}: ${message}`)
    const declared = new Set()

    for (const dependency of item.registryDependencies ?? []) {
      if (dependency.startsWith(NAMESPACE)) {
        const name = dependency.slice(NAMESPACE.length)
        if (names.has(name)) declared.add(name)
        else fail(`registryDependency "${dependency}" is not in registry.json`)
      } else if (dependency.includes(REGISTRY_HOST) || /^https?:\/\/(localhost|127\.0\.0\.1)\b/.test(dependency)) {
        fail(`write registryDependency "${dependency}" as ${NAMESPACE}<name>`)
      } else if (
        dependency.startsWith("@shadcn/") ||
        (!dependency.startsWith("@") && !dependency.includes("://"))
      ) {
        // The shadcn CLI resolves these to stock shadcn/ui, not to this registry.
        fail(`registryDependency "${dependency}" would install stock shadcn/ui, use ${NAMESPACE}<name>`)
      }
    }

    const packages = new Set(
      [...(item.dependencies ?? []), ...(item.devDependencies ?? [])].map((d) =>
        d.replace(/(.)@.*$/, "$1")
      )
    )

    for (const file of item.files ?? []) {
      const absolute = path.join(root, file.path)
      if (!existsSync(absolute)) {
        fail(`${file.path} does not exist`)
        continue
      }
      if (!/\.[jt]sx?$/.test(file.path)) continue

      for (const specifier of importsOf(readFileSync(absolute, "utf8"))) {
        const internal = specifier.startsWith("@/")
          ? specifier.slice(2)
          : specifier.startsWith(".")
            ? path.posix.join(path.posix.dirname(file.path), specifier)
            : null

        if (internal === null) {
          const name = packageName(specifier)
          if (!PROVIDED.has(name) && !packages.has(name)) {
            fail(`${file.path} imports "${specifier}", add "${name}" to dependencies`)
          }
          continue
        }

        const target = EXTENSIONS.map((ext) => internal + ext).find((p) => ownerOf.has(p))
        const owner = ownerOf.get(target)
        if (!owner) {
          fail(`${file.path} imports "${specifier}", which no registry item provides`)
        } else if (owner !== item.name && !declared.has(owner)) {
          fail(`${file.path} imports "${specifier}", add "${NAMESPACE}${owner}" to registryDependencies`)
        }
      }
    }
  }

  return errors
}

/** Compares the `theme` item with the token blocks of the docs stylesheet. */
export function checkTheme(registry, css) {
  const errors = []
  const theme = registry.items.find((item) => item.name === "theme")
  if (!theme) return ['theme: missing from registry.json']

  const blocks = { theme: new Map(), light: new Map(), dark: new Map() }
  postcss.parse(css).each((node) => {
    const block =
      node.type === "atrule" && node.name === "theme" && node.params === "inline"
        ? blocks.theme
        : node.type === "rule" && node.selector === ":root"
          ? blocks.light
          : node.type === "rule" && node.selector === ".dark"
            ? blocks.dark
            : null
    if (block) node.walkDecls((d) => void block.set(d.prop.replace(/^--/, ""), d.value))
  })

  for (const [mode, block] of Object.entries(blocks)) {
    const tokens = theme.cssVars?.[mode] ?? {}
    for (const name of new Set([...Object.keys(tokens), ...block.keys()])) {
      if (tokens[name] !== block.get(name)) {
        errors.push(
          `theme: ${mode} token "${name}" is ${tokens[name] ?? "missing"} in registry.json but ${block.get(name) ?? "missing"} in app/global.css`
        )
      }
    }
  }
  return errors
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = path.join(import.meta.dirname, "..")
  const read = (file) => readFileSync(path.join(root, file), "utf8")
  const registry = JSON.parse(read("registry.json"))
  const errors = [...checkRegistry(registry, root), ...checkTheme(registry, read("app/global.css"))]
  for (const error of errors) console.error(`error  ${error}`)
  if (errors.length > 0) process.exit(1)
  console.log(`registry.json: ${registry.items.length} items OK`)
}
