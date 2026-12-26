import { TagPicker } from "@/components/ui/tag-picker"

const tags = [
  { slug: "khai-mac", title: "Khai mạc" },
  { slug: "dien-gia", title: "Diễn giả" },
  { slug: "dem-giao-luu", title: "Đêm giao lưu" },
]

export default function TagPickerIcon() {
  return <TagPicker iconOnly tags={tags} defaultValue={["khai-mac"]} />
}
