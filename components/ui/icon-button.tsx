"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { PopoverTrigger } from "@/components/ui/popover"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

/** A button with only an icon. `label` is its accessible name and its tooltip. */
function IconButton({
  label,
  count,
  popoverTrigger,
  side,
  size = "icon-lg",
  variant = "ghost",
  className,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof Button>,
  "size" | "title" | "aria-label" | "children"
> & {
  label: string
  /** The icon. */
  children: React.ReactNode
  /** Shown on the corner and added to the name when above 0. */
  count?: number
  /** Opens the surrounding `Popover`. */
  popoverTrigger?: boolean
  /** Side of the tooltip. */
  side?: React.ComponentProps<typeof TooltipContent>["side"]
  size?: "icon-xs" | "icon-sm" | "icon" | "icon-lg"
}) {
  const shown = count !== undefined && count > 0 ? count : undefined
  const button = (
    <Button
      data-slot="icon-button"
      aria-label={shown ? `${label} (${shown})` : label}
      variant={variant}
      size={size}
      className={cn("relative", className)}
      {...props}
    />
  )

  return (
    <Tooltip>
      <TooltipTrigger
        render={popoverTrigger ? <PopoverTrigger render={button} /> : button}
      >
        {children}
        {shown && (
          <Badge
            aria-hidden
            className="pointer-events-none absolute -top-1.5 -right-1.5 h-4 min-w-4 rounded-full px-1 text-xs leading-4 tabular-nums"
          >
            {shown}
          </Badge>
        )}
      </TooltipTrigger>
      <TooltipContent side={side}>{label}</TooltipContent>
    </Tooltip>
  )
}

export { IconButton }
