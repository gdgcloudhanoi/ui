"use client"

import { Progress as ProgressPrimitive } from "@base-ui/react/progress"

import { cn } from "@/lib/utils"

/** A bar for work of a known length. `value={null}` shows work of unknown length. */
function Progress({
  className,
  children,
  indeterminateText = "Đang xử lý",
  getAriaValueText,
  ...props
}: Omit<ProgressPrimitive.Root.Props, "className"> & {
  className?: string
  /** Read by screen readers while the value is `null`. */
  indeterminateText?: string
}) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      getAriaValueText={
        getAriaValueText ??
        ((formatted, value) =>
          value === null ? indeterminateText : (formatted ?? ""))
      }
      className={cn("flex w-full min-w-0 flex-wrap gap-x-3 gap-y-2", className)}
      {...props}
    >
      {children}
      <ProgressPrimitive.Track
        data-slot="progress-track"
        className="h-1 w-full overflow-hidden rounded-full bg-secondary forced-colors:bg-[GrayText]"
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="h-full bg-primary forced-colors:bg-[Highlight] transition-[width] data-indeterminate:w-full data-indeterminate:animate-pulse motion-reduce:animate-none! motion-reduce:transition-none"
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  )
}

function ProgressLabel({
  className,
  ...props
}: Omit<ProgressPrimitive.Label.Props, "className"> & { className?: string }) {
  return (
    <ProgressPrimitive.Label
      data-slot="progress-label"
      className={cn("min-w-0 text-base font-medium wrap-break-word", className)}
      {...props}
    />
  )
}

function ProgressValue({
  className,
  ...props
}: Omit<ProgressPrimitive.Value.Props, "className"> & { className?: string }) {
  return (
    <ProgressPrimitive.Value
      data-slot="progress-value"
      className={cn(
        "ml-auto text-caption leading-6 text-muted-foreground tabular-nums",
        className
      )}
      {...props}
    />
  )
}

export { Progress, ProgressLabel, ProgressValue }
