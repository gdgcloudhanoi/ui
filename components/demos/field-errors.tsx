"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function FieldErrors() {
  const [slug, setSlug] = React.useState("Sự kiện")
  const [errors, setErrors] = React.useState<string[]>([])

  return (
    <form
      noValidate
      className="grid w-full max-w-sm gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setErrors(
          [
            /[^a-z0-9-]/.test(slug) && "Chỉ dùng chữ thường, số và dấu gạch nối.",
            slug.length < 10 && "Cần ít nhất 10 ký tự.",
          ].filter((message) => typeof message === "string")
        )
      }}
    >
      <Field invalid={errors.length > 0}>
        <FieldLabel>Đường dẫn</FieldLabel>
        <Input
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
        />
        <FieldDescription>Phần cuối của địa chỉ trang.</FieldDescription>
        <FieldError errors={errors} />
      </Field>
      <Button type="submit">Kiểm tra</Button>
    </form>
  )
}
