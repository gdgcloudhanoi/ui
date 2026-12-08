import { Tab, Tabs } from "fumadocs-ui/components/tabs"

import { demos } from "@/components/demos"
import { ComponentSource } from "@/components/docs/component-source"

/** Preview / Code tabs for a demo registered in `components/demos`. */
export function ComponentPreview({ name }: { name: string }) {
  const demo = demos[name]
  if (!demo) throw new Error(`ComponentPreview: unknown demo "${name}"`)

  const Demo = demo.component

  return (
    <Tabs items={["Preview", "Code"]}>
      <Tab>
        <div className="not-prose flex min-h-56 items-center justify-center p-8">
          <Demo />
        </div>
      </Tab>
      <Tab>
        <ComponentSource src={demo.path} />
      </Tab>
    </Tabs>
  )
}
