import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"

export default function ButtonSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="xs">Rất nhỏ</Button>
      <Button size="sm">Nhỏ</Button>
      <Button>Mặc định</Button>
      <Button size="icon-lg" variant="outline" aria-label="Thêm">
        <Plus />
      </Button>
    </div>
  )
}
