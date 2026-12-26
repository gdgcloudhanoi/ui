"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "@base-ui/react/slider"

import { cn } from "@/lib/utils"
import { useFormReset } from "@/hooks/use-form-reset"

type SliderValue = number | readonly number[]

function Slider<Value extends SliderValue = number>({
  className,
  value: valueProp,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  thumbLabels,
  getThumbValueText,
  "aria-label": ariaLabel,
  ...props
}: Omit<SliderPrimitive.Root.Props<Value>, "className" | "children"> & {
  className?: string
  /** Accessible names of the thumbs of a range. */
  thumbLabels?: string[]
  /** What screen readers say for a value, such as "50%". */
  getThumbValueText?: (value: number, index: number) => string
}) {
  const initial = defaultValue ?? (min as Value)
  const [state, setState] = React.useState<SliderValue>(initial)
  const value = (valueProp ?? state) as Value
  const ref = React.useRef<HTMLDivElement>(null)
  useFormReset(ref, () => setState(initial))
  const thumbs = Array.isArray(value) ? value.length : 1

  return (
    <SliderPrimitive.Root<Value>
      ref={ref}
      data-slot="slider"
      value={value}
      onValueChange={(next, details) => {
        onValueChange?.(next as never, details)
        if (!details.isCanceled) setState(next as SliderValue)
      }}
      min={min}
      max={max}
      thumbAlignment="edge"
      className={cn("w-full", className)}
      {...props}
    >
      <SliderPrimitive.Control className="flex h-10 w-full cursor-pointer touch-none items-center select-none data-disabled:cursor-not-allowed data-disabled:opacity-50">
        <SliderPrimitive.Track
          data-slot="slider-track"
          className="relative h-1 w-full rounded-full bg-stone select-none forced-colors:bg-[GrayText]"
        >
          <SliderPrimitive.Indicator
            data-slot="slider-range"
            className="h-full rounded-full bg-primary select-none forced-colors:bg-[Highlight]"
          />
          {Array.from({ length: thumbs }, (_, index) => (
            <SliderPrimitive.Thumb
              key={index}
              index={index}
              data-slot="slider-thumb"
              getAriaLabel={
                thumbLabels || ariaLabel
                  ? () => thumbLabels?.[index] ?? ariaLabel ?? ""
                  : undefined
              }
              getAriaValueText={
                getThumbValueText
                  ? (_, number) => getThumbValueText(number, index)
                  : undefined
              }
              // The pseudo element makes the 16px thumb a 40px target.
              className="size-4 rounded-full border-2 border-primary bg-background select-none after:absolute after:-inset-3 has-focus-visible:outline-hidden has-focus-visible:ring-2 has-focus-visible:ring-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background data-invalid:border-destructive forced-colors:data-invalid:border-4"
            />
          ))}
        </SliderPrimitive.Track>
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  )
}

export { Slider }
