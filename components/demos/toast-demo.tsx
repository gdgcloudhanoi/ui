"use client"

import { Button } from "@/components/ui/button"
import { toast, Toaster } from "@/components/ui/toast"

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {/* An app renders this once, in its root layout. */}
      <Toaster />
      <Button
        variant="outline"
        onClick={() =>
          toast.success("Đã đổi vai trò", {
            description: "Vai trò mới có hiệu lực ngay.",
          })
        }
      >
        Thành công
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast.error("Không gửi được lời mời", {
            description: "Kiểm tra kết nối mạng rồi thử lại.",
          })
        }
      >
        Lỗi
      </Button>
      <Button variant="outline" onClick={() => toast("Đang gửi email")}>
        Thông tin
      </Button>
    </div>
  )
}
