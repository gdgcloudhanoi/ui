"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field"
import { Slider } from "@/components/ui/slider"
import { useFormReset } from "@/hooks/use-form-reset"

/** A labelled slider with its current value and unit. */
function SliderField({
  label,
  description,
  error,
  unit = "",
  formatValue = (value) => `${value.toLocaleString("vi-VN")}${unit}`,
  value: valueProp,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled,
  name,
  form,
  className,
}: {
  label: React.ReactNode
  description?: React.ReactNode
  error?: string
  /** Written after the value, such as "%" or " px". */
  unit?: string
  /** Replaces the number and unit, on screen and for screen readers. */
  formatValue?: (value: number) => string
  value?: number
  /** Where the slider starts, and returns to on a form reset. Default `min`. */
  defaultValue?: number
  onValueChange?: (value: number) => void
  min?: number
  max?: number
  step?: number
  disabled?: boolean
  /** Submits the number with the surrounding form. */
  name?: string
  form?: string
  className?: string
}) {
  const initial = defaultValue ?? min
  const [state, setState] = React.useState(initial)
  const value = valueProp ?? state
  const ref = React.useRef<HTMLDivElement>(null)
  useFormReset(ref, () => setState(initial))

  return (
    <Field
      ref={ref}
      data-slot="slider-field"
      invalid={Boolean(error)}
      disabled={disabled}
      className={cn("gap-1", className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <FieldLabel className="min-w-0 wrap-break-word">{label}</FieldLabel>
        {/* Screen readers get the same text from the slider itself. */}
        <span
          aria-hidden
          className="shrink-0 text-caption text-muted-foreground tabular-nums"
        >
          {formatValue(value)}
        </span>
      </div>
      <Slider
        value={value}
        onValueChange={(next) => {
          setState(next)
          onValueChange?.(next)
        }}
        getThumbValueText={formatValue}
        min={min}
        max={max}
        step={step}
        name={name}
        form={form}
        disabled={disabled}
      />
      {description && <FieldDescription>{description}</FieldDescription>}
      <FieldError>{error}</FieldError>
    </Field>
  )
}

export { SliderField }
