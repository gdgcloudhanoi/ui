"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Checkbox } from "@/components/ui/checkbox"

/** A checkbox whose whole row is its label, for filter lists and settings. */
function CheckboxRow({
  label,
  description,
  count,
  className,
  "aria-describedby": describedBy,
  ...props
}: Omit<React.ComponentProps<typeof Checkbox>, "children"> & {
  label: React.ReactNode
  description?: React.ReactNode
  /** How many items the option matches. */
  count?: number
}) {
  const id = React.useId()
  const labelId = `${id}-label`
  const countId = `${id}-count`
  const descriptionId = `${id}-description`

  return (
    <label
      data-slot="checkbox-row"
      className={cn(
        "flex min-h-10 cursor-pointer items-start gap-3 rounded-md px-1 py-2 text-base hover:bg-muted has-data-disabled:cursor-not-allowed has-data-disabled:text-ash forced-colors:has-data-disabled:text-[GrayText] has-data-disabled:hover:bg-transparent",
        className
      )}
    >
      {/* mt-0.5 centres the box on the 24px first line. */}
      <Checkbox
        className="mt-0.5 after:hidden"
        aria-labelledby={count === undefined ? labelId : `${labelId} ${countId}`}
        aria-describedby={
          cn(description ? descriptionId : undefined, describedBy) || undefined
        }
        {...props}
      />
      <span className="flex min-w-0 flex-1 flex-col wrap-break-word">
        <span id={labelId}>{label}</span>
        {description && (
          <span
            id={descriptionId}
            className="text-caption leading-normal text-muted-foreground"
          >
            {description}
          </span>
        )}
      </span>
      {count !== undefined && (
        <span
          id={countId}
          className="shrink-0 text-muted-foreground tabular-nums"
        >
          {count.toLocaleString("vi-VN")}
        </span>
      )}
    </label>
  )
}

export { CheckboxRow }
