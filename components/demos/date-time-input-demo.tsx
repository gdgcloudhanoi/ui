"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { DateTimeInput } from "@/components/ui/date-time-input"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"

export default function DateTimeInputDemo() {
  const [sent, setSent] = React.useState<string>()

  return (
    <form
      action={(data) => setSent(String(data.get("capturedAt")))}
      className="flex w-full max-w-xs flex-col items-start gap-3"
    >
      <Field>
        <FieldLabel>Ngày chụp</FieldLabel>
        <DateTimeInput
          name="capturedAt"
          defaultValue={Date.parse("2026-12-05T09:30:15+07:00")}
        />
        <FieldDescription>Giờ Việt Nam.</FieldDescription>
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Lưu</Button>
        <Button type="reset" variant="outline">
          Đặt lại
        </Button>
      </div>
      {sent !== undefined && (
        <output className="font-mono text-code break-all">
          capturedAt: {sent || "(trống)"}
        </output>
      )}
    </form>
  )
}
