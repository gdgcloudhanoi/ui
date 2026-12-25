import { Badge, BadgeNew } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <BadgeNew />
      <Badge variant="secondary">Bản nháp</Badge>
      <Badge variant="outline">Ẩn</Badge>
      <Badge variant="destructive">Đã khoá</Badge>
    </div>
  )
}
