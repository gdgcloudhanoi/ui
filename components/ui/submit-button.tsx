"use client"

import * as React from "react"
import { useFormStatus } from "react-dom"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

/** A submit button that is busy while the surrounding form's action runs. */
function SubmitButton({
  children = "Lưu",
  className,
  disabled,
  pendingLabel = "Đang xử lý",
  ...props
}: React.ComponentProps<typeof Button> & {
  /** Announced by the spinner while the form is pending. */
  pendingLabel?: string
}) {
  const { pending } = useFormStatus()

  return (
    <Button
      type="submit"
      data-slot="submit-button"
      aria-busy={pending || undefined}
      disabled={pending || disabled}
      // Keeps the focus on the button while the action runs.
      focusableWhenDisabled={pending}
      className={cn(
        "data-disabled:cursor-not-allowed data-disabled:bg-secondary data-disabled:text-ash",
        className
      )}
      {...props}
    >
      {pending && <Spinner aria-label={pendingLabel} />}
      {children}
    </Button>
  )
}

export { SubmitButton }
