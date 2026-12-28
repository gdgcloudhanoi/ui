"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { TagPicker, type Tag } from "@/components/ui/tag-picker"

const initial: Tag[] = [
  { slug: "devfest-2026", title: "DevFest Cloud Hanoi 2026" },
  { slug: "khai-mac", title: "Khai mạc" },
  { slug: "dien-gia", title: "Diễn giả" },
  { slug: "dem-giao-luu", title: "Đêm giao lưu" },
  { slug: "workshop", title: "Workshop: triển khai ứng dụng lên Cloud Run" },
  ...Array.from({ length: 20 }, (_, i) => ({
    slug: `phong-${i + 1}`,
    title: `Phòng hội thảo ${i + 1}`,
  })),
]

export default function TagPickerDemo() {
  const [tags, setTags] = React.useState(initial)
  const [sent, setSent] = React.useState<string>()

  // Stands in for a Server Action. A title with "lỗi" fails.
  async function createTag(title: string) {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (title.toLowerCase().includes("lỗi")) {
      return { error: "Máy chủ từ chối tên này." }
    }
    const tag = { slug: `tag-${tags.length + 1}`, title }
    setTags((other) => [...other, tag])
    return tag
  }

  return (
    <form
      action={(data) => setSent(data.getAll("tags").join(", "))}
      className="flex w-full max-w-sm flex-col items-start gap-3"
    >
      <TagPicker
        name="tags"
        tags={tags}
        defaultValue={["devfest-2026"]}
        onCreate={createTag}
      />
      <div className="flex gap-2">
        <Button type="submit">Lưu</Button>
        <Button type="reset" variant="outline">
          Đặt lại
        </Button>
      </div>
      {sent !== undefined && (
        <output className="font-mono text-code break-all">tags: {sent}</output>
      )}
    </form>
  )
}
