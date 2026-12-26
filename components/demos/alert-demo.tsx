import { CircleAlertIcon, InfoIcon } from "lucide-react"

import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

export default function AlertDemo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Alert>
        <InfoIcon aria-hidden />
        <AlertTitle>Ảnh đã ẩn không hiện công khai</AlertTitle>
        <AlertDescription>Bạn vẫn xem được ở trang quản lý.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <CircleAlertIcon aria-hidden />
        <AlertTitle>Bộ nhớ sắp đầy</AlertTitle>
        <AlertAction>
          <Button variant="outline" size="sm">
            Dọn bớt
          </Button>
        </AlertAction>
      </Alert>
      <Alert>
        <AlertTitle>Không có biểu tượng</AlertTitle>
        <AlertDescription>Tiêu đề và mô tả vẫn thẳng cột.</AlertDescription>
      </Alert>
    </div>
  )
}
