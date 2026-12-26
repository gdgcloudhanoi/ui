"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { FieldError } from "@/components/ui/field"
import { OptionGroup, OptionMarker } from "@/components/ui/option-marker"

export default function OptionMarkerDemo() {
  const [sent, setSent] = React.useState<string>()
  const [error, setError] = React.useState(false)

  return (
    <form
      className="flex w-full max-w-md flex-col items-start gap-4"
      noValidate
      // A page with a server would pass a Server Action to `action`.
      onSubmit={(event) => {
        event.preventDefault()
        const data = new FormData(event.currentTarget)
        setError(!data.get("level"))
        setSent(data.get("level") ? JSON.stringify([...data]) : undefined)
      }}
      onReset={() => {
        setError(false)
        setSent(undefined)
      }}
    >
      <OptionGroup
        legend="Kinh nghiệm với Google Cloud"
        className="w-full"
        invalid={error}
        aria-describedby={error ? "level-error" : undefined}
      >
        <OptionMarker type="radio" name="level" value="new" hint="Chưa từng sử dụng" aria-invalid={error || undefined}>
          Mới bắt đầu
        </OptionMarker>
        <OptionMarker type="radio" name="level" value="daily" hint="Dùng hằng ngày" aria-invalid={error || undefined}>
          Thành thạo
        </OptionMarker>
        {error && <FieldError id="level-error">Chọn một mức độ.</FieldError>}
      </OptionGroup>
      <OptionGroup legend="Chủ đề bạn quan tâm" className="w-full">
        <OptionMarker name="topic" value="ai" defaultChecked>
          AI và Machine Learning
        </OptionMarker>
        <OptionMarker name="topic" value="security">
          Bảo mật
        </OptionMarker>
        <OptionMarker name="topic" value="closed" disabled>
          Codelab (đã hết chỗ)
        </OptionMarker>
        <OptionMarker name="terms" value="yes">
          Tôi đồng ý với{" "}
          <a href="https://gdg.community.dev/participation-terms/" className="text-foreground underline">
            Điều khoản tham gia GDG
          </a>
          .
        </OptionMarker>
      </OptionGroup>
      <div className="flex gap-3">
        <Button type="submit">Gửi</Button>
        <Button type="reset" variant="outline">
          Đặt lại
        </Button>
      </div>
      {sent && <p className="text-caption wrap-anywhere">{sent}</p>}
    </form>
  )
}
