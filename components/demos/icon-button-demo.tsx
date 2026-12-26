import { RotateCcwIcon, TagsIcon, Trash2Icon } from "lucide-react"

import { IconButton } from "@/components/ui/icon-button"

export default function IconButtonDemo() {
  return (
    <div className="flex gap-3">
      <IconButton label="Hoàn tác">
        <RotateCcwIcon />
      </IconButton>
      <IconButton label="Gắn thẻ" variant="outline" count={3}>
        <TagsIcon />
      </IconButton>
      <IconButton label="Xoá ảnh" className="text-destructive hover:text-destructive">
        <Trash2Icon />
      </IconButton>
    </div>
  )
}
