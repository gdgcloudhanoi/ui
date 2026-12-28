"use client"

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const toggleVariants = cva(
  // Pressed shows as a dark frame on a filled background, not by hue.
  "inline-flex min-w-0 items-center justify-center gap-2 rounded-lg border border-transparent text-base font-medium text-foreground transition-colors outline-none focus-visible:outline-hidden select-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:text-ash data-disabled:pointer-events-none data-disabled:text-ash aria-invalid:border-destructive forced-colors:aria-invalid:border-2 aria-pressed:border-foreground aria-pressed:bg-secondary data-disabled:aria-pressed:border-ash data-disabled:aria-pressed:text-ash forced-colors:focus-visible:outline-[CanvasText] forced-colors:aria-pressed:forced-color-adjust-none forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText] forced-colors:data-disabled:aria-pressed:bg-[GrayText] forced-colors:data-disabled:aria-pressed:text-[HighlightText] motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-transparent",
        outline: "border-border bg-background",
      },
      size: {
        default: "min-h-9 min-w-9 px-3",
        sm: "min-h-8 min-w-8 px-2",
        lg: "min-h-10 min-w-10 px-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Toggle<Value extends string = string>({
  className,
  variant,
  size,
  ...props
}: Omit<TogglePrimitive.Props<Value>, "className"> &
  VariantProps<typeof toggleVariants> & { className?: string }) {
  return (
    <TogglePrimitive<Value>
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size }), className)}
      {...props}
    />
  )
}

export { Toggle, toggleVariants }
