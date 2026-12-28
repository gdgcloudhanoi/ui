"use client"

import * as React from "react"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"
import type { VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"
import { Toggle, toggleVariants } from "@/components/ui/toggle"

type ToggleStyle = VariantProps<typeof toggleVariants>

const ToggleGroupContext = React.createContext<ToggleStyle>({})

function ToggleGroup<Value extends string = string>({
  className,
  variant,
  size,
  ...props
}: Omit<ToggleGroupPrimitive.Props<Value>, "className"> &
  ToggleStyle & { className?: string }) {
  return (
    <ToggleGroupContext value={{ variant, size }}>
      <ToggleGroupPrimitive<Value>
        data-slot="toggle-group"
        className={cn(
          "flex w-fit max-w-full flex-wrap items-center gap-2 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
          className
        )}
        {...props}
      />
    </ToggleGroupContext>
  )
}

function ToggleGroupItem<Value extends string = string>({
  variant,
  size,
  ...props
}: React.ComponentProps<typeof Toggle<Value>>) {
  const group = React.useContext(ToggleGroupContext)

  return (
    <Toggle<Value>
      data-slot="toggle-group-item"
      variant={variant ?? group.variant}
      size={size ?? group.size}
      {...props}
    />
  )
}

export { ToggleGroup, ToggleGroupItem }
