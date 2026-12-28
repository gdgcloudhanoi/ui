import { EyeOffIcon, ScanFaceIcon } from "lucide-react"

import { Toggle } from "@/components/ui/toggle"

export default function ToggleDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Toggle variant="outline">
        <ScanFaceIcon />
        Khung mặt
      </Toggle>
      <Toggle defaultPressed aria-label="Ảnh ẩn">
        <EyeOffIcon />
      </Toggle>
      <Toggle variant="outline" disabled>
        Bản nháp
      </Toggle>
    </div>
  )
}
