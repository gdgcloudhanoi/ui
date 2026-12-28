"use client"

import { Input } from "@/components/ui/input"
import { SubmitButton } from "@/components/ui/submit-button"

const save = () => new Promise<void>((resolve) => setTimeout(resolve, 1500))

export default function SubmitButtonDemo() {
  return (
    <form action={save} className="flex w-full max-w-sm gap-2">
      <Input aria-label="Tên thẻ" name="name" placeholder="Tên thẻ" />
      <SubmitButton />
    </form>
  )
}
