"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { StatusAlert } from "@/components/ui/status-alert"

const results = [
  { status: "info", title: "Đưa mã QR vào khung hình" },
  { status: "success", title: "Check-in thành công" },
  { status: "warning", title: "Vé đã check-in trước đó" },
  { status: "error", title: "Vé không hợp lệ" },
] as const

export default function StatusAlertLive() {
  const [index, setIndex] = React.useState(0)

  return (
    <div className="flex w-full max-w-md flex-col items-start gap-3">
      <StatusAlert {...results[index]} />
      <Button variant="outline" onClick={() => setIndex((index + 1) % results.length)}>
        Quét vé tiếp theo
      </Button>
    </div>
  )
}
