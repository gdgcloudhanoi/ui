"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { CheckboxRow } from "@/components/ui/checkbox-row"
import { SliderField } from "@/components/ui/slider-field"

export default function CheckboxForm() {
  const [sent, setSent] = React.useState<string>()

  return (
    <form
      // A Server Action goes here. React resets the form after it succeeds.
      action={(data) => setSent(new URLSearchParams(data as never).toString())}
      className="flex w-full max-w-xs flex-col gap-3"
    >
      <CheckboxRow name="public" label="Công khai" defaultChecked />
      <SliderField
        name="opacity"
        label="Độ mờ"
        unit="%"
        min={10}
        defaultValue={80}
      />
      <div className="flex gap-2">
        <Button type="submit">Lưu</Button>
        <Button type="reset" variant="outline">
          Đặt lại
        </Button>
      </div>
      {sent !== undefined && (
        <output className="font-mono text-code break-all">{sent}</output>
      )}
    </form>
  )
}
