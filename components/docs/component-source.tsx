import { readFile } from "node:fs/promises"
import path from "node:path"
import { ServerCodeBlock } from "fumadocs-ui/components/codeblock.rsc"

/** Renders a project file as a highlighted code block (read at build time). */
export async function ComponentSource({
  src,
  title,
  lang = "tsx",
}: {
  src: string
  title?: string
  lang?: string
}) {
  const code = await readFile(path.join(process.cwd(), src), "utf8")

  return (
    <ServerCodeBlock
      code={code.trimEnd()}
      lang={lang}
      codeblock={{ title: title ?? src, viewportProps: { className: "max-h-[32rem]" } }}
    />
  )
}
