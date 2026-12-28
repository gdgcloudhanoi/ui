import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Quyền riêng tư
      </PopoverTrigger>
      <PopoverContent>
        <PopoverHeader>
          <PopoverTitle>Ảnh chụp tại sự kiện</PopoverTitle>
          <PopoverDescription>
            Bạn có thể yêu cầu gỡ ảnh có mặt mình bất kỳ lúc nào.
          </PopoverDescription>
        </PopoverHeader>
        <PopoverClose render={<Button variant="outline" className="self-end" />}>
          Đã hiểu
        </PopoverClose>
      </PopoverContent>
    </Popover>
  )
}
