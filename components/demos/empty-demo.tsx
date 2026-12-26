import { ImagesIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <Empty className="border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <ImagesIcon />
        </EmptyMedia>
        <EmptyTitle>Chưa có ảnh nào</EmptyTitle>
        <EmptyDescription>Ảnh tải lên sẽ hiện ở đây.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>Tải ảnh lên</Button>
      </EmptyContent>
    </Empty>
  )
}
